/* ==========================================================================
   Viendo Operadores — Hyperbolic Optical Lens Engine (Canvas 2D)
   Inspired by the Poincaré-disk optical medallion of labs.gaugelife.me
   Compatible with file:// OBS Browser Sources (no ES module CORS issues)
   ========================================================================== */

(function (global) {
  'use strict';

  var DEFAULT_NODES = [
    { id: 'R',   label: 'ℝ', angle: -135 * Math.PI / 180 }, // Top-left
    { id: 'D',   label: 'D', angle:  -45 * Math.PI / 180 }, // Top-right
    { id: 'Nab', label: '∇', angle:   45 * Math.PI / 180 }, // Bottom-right
    { id: 'H',   label: 'Ĥ', angle:  135 * Math.PI / 180 }  // Bottom-left
  ];

  var PALETTES = {
    dark: {
      medallionFillInner: '#1b1e24',
      medallionFillOuter: '#14161a',
      medallionBorder: 'rgba(255, 255, 255, 0.13)',
      medallionHighlight: 'rgba(255, 255, 255, 0.18)',
      diskDash: 'rgba(255, 255, 255, 0.15)',
      ghostArc: 'rgba(255, 255, 255, 0.085)',
      accent: '#ec6b82',
      accentSoft: 'rgba(236, 107, 130, 0.28)',
      accentGlow: 'rgba(236, 107, 130, 0.45)',
      aux: '#6ac2a3',
      nodeStroke: '#cfd1d6',
      nodeFill: '#17191d',
      labelMuted: '#9ea3ae',
      labelActive: '#ec6b82'
    },
    light: {
      medallionFillInner: '#ffffff',
      medallionFillOuter: '#f5f4f0',
      medallionBorder: 'rgba(24, 25, 28, 0.10)',
      medallionHighlight: 'rgba(255, 255, 255, 0.95)',
      diskDash: 'rgba(24, 25, 28, 0.15)',
      ghostArc: 'rgba(24, 25, 28, 0.08)',
      accent: '#b52945',
      accentSoft: 'rgba(181, 41, 69, 0.22)',
      accentGlow: 'rgba(181, 41, 69, 0.30)',
      aux: '#2b7059',
      nodeStroke: '#23252a',
      nodeFill: '#ffffff',
      labelMuted: '#6c707a',
      labelActive: '#b52945'
    }
  };

  /**
   * Draws a single hyperbolic geodesic (circular arc orthogonal to the unit disk)
   * between two boundary angles a1 and a2 on a disk centered at (cx, cy) with radius R.
   */
  function strokeGeodesic(ctx, cx, cy, R, a1, a2) {
    var diff = a2 - a1;
    // Normalize to (-PI, PI]
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff <= -Math.PI) diff += Math.PI * 2;

    var absDiff = Math.abs(diff);

    // Nearly antipodal -> straight diameter
    if (Math.abs(absDiff - Math.PI) < 0.035) {
      ctx.beginPath();
      ctx.moveTo(cx + R * Math.cos(a1), cy + R * Math.sin(a1));
      ctx.lineTo(cx + R * Math.cos(a2), cy + R * Math.sin(a2));
      ctx.stroke();
      return;
    }

    var half = absDiff / 2;
    var mid = a1 + diff / 2;
    var cosHalf = Math.cos(half);
    if (Math.abs(cosHalf) < 0.001) return;

    // Center of the orthogonal circle lies along mid at distance R / cos(half)
    var d = R / cosHalf;
    var ocx = cx + d * Math.cos(mid);
    var ocy = cy + d * Math.sin(mid);
    var orad = R * Math.tan(half);

    var p1x = cx + R * Math.cos(a1);
    var p1y = cy + R * Math.sin(a1);
    var p2x = cx + R * Math.cos(a2);
    var p2y = cy + R * Math.sin(a2);

    var theta1 = Math.atan2(p1y - ocy, p1x - ocx);
    var theta2 = Math.atan2(p2y - ocy, p2x - ocx);

    // Choose the shorter arc (the one inside the disk)
    var arcDelta = theta2 - theta1;
    while (arcDelta > Math.PI) arcDelta -= Math.PI * 2;
    while (arcDelta <= -Math.PI) arcDelta += Math.PI * 2;

    ctx.beginPath();
    ctx.arc(ocx, ocy, orad, theta1, theta2, arcDelta < 0);
    ctx.stroke();
  }

  /**
   * Mounts an animated or static Hyperbolic Optical Lens on a <canvas>.
   * Options:
   *  - size: logical CSS size (default canvas width)
   *  - mode: 'dark' | 'light'
   *  - activeIndex: 0..3 (default 1 => 'D')
   *  - cycleNodes: boolean (slowly morph active node across all 4)
   *  - cycleInterval: ms between node transitions (default 7500)
   *  - showMedallion: boolean (outer circular liquid-glass shell, default true)
   *  - showLabels: boolean (show ℝ, D, ∇, Ĥ labels, default true)
   *  - rayCount: number of crimson geodesic curves (default 13)
   *  - animate: boolean (default true)
   *  - speed: animation speed multiplier (default 1)
   *  - nodes: custom array of {label, angle}
   */
  function createOpticalLens(canvas, options) {
    var opts = Object.assign({
      mode: 'dark',
      activeIndex: 1,
      cycleNodes: false,
      cycleInterval: 7500,
      showMedallion: true,
      showLabels: true,
      rayCount: 13,
      animate: true,
      speed: 1,
      nodes: DEFAULT_NODES
    }, options || {});

    var ctx = canvas.getContext('2d');
    var rafId = null;
    var startTime = performance.now();
    var currentAngle = opts.nodes[opts.activeIndex % opts.nodes.length].angle;
    var targetIndex = opts.activeIndex % opts.nodes.length;
    var lastSwitch = startTime;

    function configureDPI() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cssW = opts.size || canvas.clientWidth || canvas.width || 360;
      var cssH = opts.size || canvas.clientHeight || canvas.height || 360;
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: cssW, h: cssH };
    }

    function shortestAngleLerp(from, to, t) {
      var diff = to - from;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff <= -Math.PI) diff += Math.PI * 2;
      return from + diff * t;
    }

    function render(now) {
      var dims = configureDPI();
      var w = dims.w;
      var h = dims.h;
      var cx = w / 2;
      var cy = h / 2;
      var pal = PALETTES[opts.mode] || PALETTES.dark;
      var t = ((now - startTime) / 1000) * opts.speed;

      // Node cycling if enabled
      if (opts.cycleNodes && (now - lastSwitch) > opts.cycleInterval) {
        targetIndex = (targetIndex + 1) % opts.nodes.length;
        lastSwitch = now;
      }

      var desiredAngle = opts.nodes[targetIndex].angle;
      currentAngle = opts.animate
        ? shortestAngleLerp(currentAngle, desiredAngle, 0.045)
        : desiredAngle;

      ctx.clearRect(0, 0, w, h);

      var outerR = Math.min(w, h) * 0.46;
      var diskR = opts.showMedallion ? outerR * 0.67 : Math.min(w, h) * 0.39;

      // 1. Medallion Glass Body
      if (opts.showMedallion) {
        ctx.save();
        // Subtle ambient glow behind medallion
        var glowGrad = ctx.createRadialGradient(
          cx + Math.cos(currentAngle) * diskR * 0.35,
          cy + Math.sin(currentAngle) * diskR * 0.35,
          outerR * 0.1,
          cx, cy, outerR * 1.08
        );
        glowGrad.addColorStop(0, opts.mode === 'dark' ? 'rgba(236, 107, 130, 0.10)' : 'rgba(181, 41, 69, 0.05)');
        glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, outerR * 1.08, 0, Math.PI * 2);
        ctx.fill();

        // Main circular lens surface
        var bodyGrad = ctx.createRadialGradient(
          cx - outerR * 0.25, cy - outerR * 0.3, outerR * 0.08,
          cx, cy, outerR
        );
        bodyGrad.addColorStop(0, pal.medallionFillInner);
        bodyGrad.addColorStop(1, pal.medallionFillOuter);

        ctx.shadowColor = opts.mode === 'dark' ? 'rgba(0, 0, 0, 0.55)' : 'rgba(24, 25, 28, 0.10)';
        ctx.shadowBlur = outerR * 0.16;
        ctx.shadowOffsetY = outerR * 0.04;

        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowColor = 'transparent';
        ctx.lineWidth = Math.max(1, outerR * 0.009);
        ctx.strokeStyle = pal.medallionBorder;
        ctx.stroke();

        // Subtle specular top crescent
        var specGrad = ctx.createLinearGradient(cx, cy - outerR, cx, cy);
        specGrad.addColorStop(0, pal.medallionHighlight);
        specGrad.addColorStop(0.45, 'rgba(255,255,255,0)');
        ctx.strokeStyle = specGrad;
        ctx.lineWidth = Math.max(1, outerR * 0.01);
        ctx.beginPath();
        ctx.arc(cx, cy, outerR - 1, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Dashed Poincaré Disk Horizon
      ctx.save();
      ctx.strokeStyle = pal.diskDash;
      ctx.lineWidth = Math.max(1, diskR * 0.012);
      ctx.setLineDash([Math.max(3, diskR * 0.045), Math.max(3, diskR * 0.042)]);
      ctx.beginPath();
      ctx.arc(cx, cy, diskR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 3. Faint Structural Orthogonal Geodesics (Clipped to disk)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, diskR, 0, Math.PI * 2);
      ctx.clip();

      ctx.strokeStyle = pal.ghostArc;
      ctx.lineWidth = Math.max(0.85, diskR * 0.011);
      var structuralPairs = [
        [-Math.PI * 0.88, -Math.PI * 0.12],
        [ Math.PI * 0.12,  Math.PI * 0.88],
        [-Math.PI * 0.62,  Math.PI * 0.62],
        [-Math.PI * 0.38,  Math.PI * 0.38],
        [-Math.PI * 0.75,  Math.PI * 0.25],
        [-Math.PI * 0.25,  Math.PI * 0.75]
      ];
      for (var s = 0; s < structuralPairs.length; s++) {
        strokeGeodesic(ctx, cx, cy, diskR, structuralPairs[s][0], structuralPairs[s][1]);
      }

      // 4. Signature Crimson Hyperbolic Geodesic Fan converging on active node
      // Spread of opposite boundary angles around (currentAngle + PI)
      var rays = opts.rayCount;
      var breathe = opts.animate ? Math.sin(t * 0.9) * 0.055 : 0;
      var spread = 1.28 + breathe; // radians spread on opposite horizon

      for (var i = 0; i < rays; i++) {
        var frac = rays === 1 ? 0.5 : i / (rays - 1); // 0..1
        var centered = (frac - 0.5) * 2;              // -1..1
        var shimmer = opts.animate ? Math.sin(t * 1.35 + i * 0.45) * 0.018 : 0;
        var originAngle = currentAngle + Math.PI + centered * (spread * 0.5) + shimmer;

        // Slight caustic focal envelope: central rays are slightly stronger & crisper
        var weight = 1 - Math.abs(centered) * 0.52;
        var pulseAlpha = opts.animate ? 0.07 * Math.sin(t * 1.15 - i * 0.35) : 0;
        var alpha = Math.max(0.16, Math.min(0.95, 0.28 + weight * 0.56 + pulseAlpha));

        ctx.strokeStyle = pal.accent;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(0.9, diskR * (0.010 + weight * 0.008));

        // Slight convergence toward active point on horizon
        var targetSpread = centered * 0.035;
        strokeGeodesic(ctx, cx, cy, diskR, originAngle, currentAngle + targetSpread);
      }

      // Subtle luminous focal waist highlight near active node
      var focusX = cx + Math.cos(currentAngle) * diskR * 0.72;
      var focusY = cy + Math.sin(currentAngle) * diskR * 0.72;
      var waistGrad = ctx.createRadialGradient(focusX, focusY, 0, focusX, focusY, diskR * 0.55);
      waistGrad.addColorStop(0, pal.accentSoft);
      waistGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = opts.animate ? (0.45 + 0.15 * Math.sin(t * 1.4)) : 0.48;
      ctx.fillStyle = waistGrad;
      ctx.beginPath();
      ctx.arc(focusX, focusY, diskR * 0.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // 5. Nodes & Mathematical Labels
      var nodeRadius = Math.max(3.2, diskR * 0.056);
      var labelDist = diskR + Math.max(14, diskR * 0.22);
      var fontSize = Math.max(12, Math.round(diskR * 0.195));

      for (var n = 0; n < opts.nodes.length; n++) {
        var nd = opts.nodes[n];
        var nx = cx + Math.cos(nd.angle) * diskR;
        var ny = cy + Math.sin(nd.angle) * diskR;

        // Proximity to currentAngle determines active styling smoothly
        var angleDiff = Math.abs(shortestAngleLerp(currentAngle, nd.angle, 1) - currentAngle);
        var isActive = angleDiff < 0.28;

        if (isActive) {
          // Outer soft halo
          ctx.save();
          var haloR = nodeRadius * (opts.animate ? (2.4 + 0.3 * Math.sin(t * 2.2)) : 2.3);
          var haloGrad = ctx.createRadialGradient(nx, ny, nodeRadius * 0.4, nx, ny, haloR);
          haloGrad.addColorStop(0, pal.accentGlow);
          haloGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = haloGrad;
          ctx.beginPath();
          ctx.arc(nx, ny, haloR, 0, Math.PI * 2);
          ctx.fill();

          // Filled crimson node
          ctx.fillStyle = pal.accent;
          ctx.beginPath();
          ctx.arc(nx, ny, nodeRadius * 1.32, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // Hollow editorial node
          ctx.save();
          ctx.fillStyle = pal.nodeFill;
          ctx.strokeStyle = pal.nodeStroke;
          ctx.lineWidth = Math.max(1.3, diskR * 0.017);
          ctx.beginPath();
          ctx.arc(nx, ny, nodeRadius * 0.92, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        if (opts.showLabels) {
          var lx = cx + Math.cos(nd.angle) * labelDist;
          var ly = cy + Math.sin(nd.angle) * labelDist;
          ctx.save();
          ctx.font = (isActive ? '600 ' : '400 ') + fontSize + 'px "Newsreader", Georgia, serif';
          ctx.fillStyle = isActive ? pal.labelActive : pal.labelMuted;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(nd.label, lx, ly);
          ctx.restore();
        }
      }

      if (opts.animate) {
        rafId = requestAnimationFrame(render);
      }
    }

    // Initial render
    render(performance.now());

    return {
      setActive: function (idx) {
        targetIndex = ((idx % opts.nodes.length) + opts.nodes.length) % opts.nodes.length;
        lastSwitch = performance.now();
        if (!opts.animate) render(performance.now());
      },
      setMode: function (mode) {
        opts.mode = mode;
        if (!opts.animate) render(performance.now());
      },
      setOption: function (key, val) {
        opts[key] = val;
        if (!opts.animate) render(performance.now());
      },
      redraw: function () {
        render(performance.now());
      },
      destroy: function () {
        if (rafId) cancelAnimationFrame(rafId);
      }
    };
  }

  global.ViendoOps = global.ViendoOps || {};
  global.ViendoOps.DEFAULT_NODES = DEFAULT_NODES;
  global.ViendoOps.createOpticalLens = createOpticalLens;
})(window);
