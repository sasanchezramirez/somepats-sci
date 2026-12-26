#!/usr/bin/env python3
"""
Gauge Life Broadcast Studio Server (zero external dependencies)
Serves all static HTML/CSS/JS/SVG files on port 8787 AND provides real-time
Server-Sent Events (SSE) sync between Presenter Remote controllers and OBS Browser Sources.

Usage:
  python3 studio.py
  python3 studio.py --port 8787 --host 0.0.0.0   # allow controlling from phone on same Wi-Fi
"""

import argparse
import http.server
import json
import os
import queue
import socketserver
import threading
import urllib.parse

# Shared in-memory deck states keyed by deck id (e.g. "poop-manager")
STATE_LOCK = threading.Lock()
DEFAULT_STATE = {
    "visible": False,
    "slide": 1,
    "detectObstructed": False,
    "identifyStep": "absent",
    "countStep": 1,
    "scrim": 0.78,
    "showCornerBadge": True,
    "mode": "dark",
}

ALLOWED_KEYS = tuple(DEFAULT_STATE.keys())

DECK_STATES = {
    "poop-manager": dict(DEFAULT_STATE)
}
SUBSCRIBERS = {}  # deck_id -> list of queue.Queue


def get_state(deck_id):
    with STATE_LOCK:
        if deck_id not in DECK_STATES:
            DECK_STATES[deck_id] = dict(DEFAULT_STATE)
        return dict(DECK_STATES[deck_id])


def update_state(deck_id, patch):
    with STATE_LOCK:
        st = DECK_STATES.setdefault(deck_id, dict(DEFAULT_STATE))
        for k, v in patch.items():
            if k in ALLOWED_KEYS:
                st[k] = v
        snapshot = dict(st)
        queues = list(SUBSCRIBERS.get(deck_id, []))

    payload = json.dumps(snapshot)
    for q in queues:
        try:
            q.put_nowait(payload)
        except queue.Full:
            pass
    return snapshot


class StudioHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

    def log_message(self, fmt, *args):
        # Keep console output crisp and quiet
        pass

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)

        if parsed.path == "/api/deck/state":
            deck_id = qs.get("deck", ["poop-manager"])[0]
            body = json.dumps(get_state(deck_id)).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if parsed.path == "/api/deck/events":
            deck_id = qs.get("deck", ["poop-manager"])[0]
            q = queue.Queue(maxsize=32)
            with STATE_LOCK:
                SUBSCRIBERS.setdefault(deck_id, []).append(q)

            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream; charset=utf-8")
            self.send_header("Connection", "keep-alive")
            self.send_header("X-Accel-Buffering", "no")
            self.end_headers()

            try:
                # Immediately push current state
                init_payload = json.dumps(get_state(deck_id))
                self.wfile.write(f"data: {init_payload}\n\n".encode("utf-8"))
                self.wfile.flush()

                while True:
                    try:
                        msg = q.get(timeout=15)
                        self.wfile.write(f"data: {msg}\n\n".encode("utf-8"))
                        self.wfile.flush()
                    except queue.Empty:
                        # Keepalive comment
                        self.wfile.write(b": keepalive\n\n")
                        self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, OSError):
                pass
            finally:
                with STATE_LOCK:
                    subs = SUBSCRIBERS.get(deck_id, [])
                    if q in subs:
                        subs.remove(q)
            return

        return super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)

        if parsed.path == "/api/deck/state":
            deck_id = qs.get("deck", ["poop-manager"])[0]
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                patch = json.loads(raw.decode("utf-8"))
            except json.JSONDecodeError:
                self.send_response(400)
                self.send_header("Content-Length", "0")
                self.end_headers()
                return

            updated = update_state(deck_id, patch)
            body = json.dumps(updated).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        self.send_response(404)
        self.send_header("Content-Length", "0")
        self.end_headers()


class ThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main():
    parser = argparse.ArgumentParser(description="Gauge Life Broadcast Studio Server")
    parser.add_argument("--host", default="127.0.0.1", help="Bind address (use 0.0.0.0 for phone control)")
    parser.add_argument("--port", type=int, default=8787, help="Port number (default: 8787)")
    args = parser.parse_args()

    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    server = ThreadingHTTPServer((args.host, args.port), StudioHandler)
    print(f"Gauge Life Studio Server running on http://{args.host}:{args.port}/", flush=True)
    print(f"  Portal:        http://{args.host}:{args.port}/index.html", flush=True)
    print(f"  Poop Manager:  http://{args.host}:{args.port}/implications/poop-manager/index.html", flush=True)
    print(f"  Stream 01 Hub: http://{args.host}:{args.port}/implications/poop-manager/streams/stream-01/remote.html", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping studio server.", flush=True)
        server.server_close()


if __name__ == "__main__":
    main()
