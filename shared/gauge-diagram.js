/* ==========================================================================
   Gauge Life — Polar Reference-Frame Diagram Engine (Canvas 2D)
   Faithful to gaugelife.me/implicaciones/:
     φ₀ Invariante (0°) · φ₁ Implicaciones (60°) · φ₂ Expresiones (145°) · φ₃ Fundamentos (225°)
   Compatible with file:// OBS Browser Sources
   ========================================================================== */

(function (global) {
  'use strict';

  // Angles measured clockwise from 12 o'clock (θ = 0° at top, matching gaugelife.me!)
  var DEFAULT_FRAMES = [
    { id: 'phi0', symbol: 'φ₀', name: 'Invariante',    deg: 0,   desc: 'vista íntegra' },
    { id: 'phi1', symbol: 'φ₁', name: 'Implicaciones', deg: 60,  desc: 'ingeniería y sistemas' },
    { id: 'phi2', symbol: 'φ₂', name: 'Expresiones',   deg: 145, desc: 'literatura, música y pintura' },
    { id: 'phi3', symbol: 'φ₃', name: 'Fundamentos',   deg: 225, desc: 'física y filosofía' }
  ];

  var PALETTES = {
    dark: {
      outerDash: 'rgba(234, 228, 217, 0.22)',
      innerRing: 'rgba(234, 228, 217, 0.14)',
      axis: 'rgba(234, 228, 217, 0.11)',
      projDash: 'rgba(201, 158, 103, 0.34)',
      arcFill: 'rgba(201, 158, 103, 0.08)',
      arcStroke: 'rgba(201, 158, 103, 0.36)',
      accent: '#c99e67',
      accentGlow: 'rgba(201, 158, 103, 0.36)',
      ink: '#eae4d9',
      muted: '#9a9285',
      nodeFill: '#161513',
      nodeStroke: '#d3ccc0',
      centerDot: '#eae4d9',
      tick: 'rgba(234, 228, 217, 0.18)'
    },
    light: {
      outerDash: 'rgba(27, 26, 24, 0.22)',
      innerRing: 'rgba(27, 26, 24, 0.15)',
      axis: 'rgba(27, 26, 24, 0.11)',
      projDash: 'rgba(140, 79, 43, 0.32)',
      arcFill: 'rgba(140, 79, 43, 0.07)',
      arcStroke: 'rgba(140, 79, 43, 0.34)',
      accent: '#8c4f2b',
      accentGlow: 'rgba(140, 79, 43, 0.26)',
      ink: '#1b1a18',
      muted: '#625d55',
      nodeFill: '#f6f3ec',
      nodeStroke: '#33312d',
      centerDot: '#1b1a18',
      tick: 'rgba(27, 26, 24, 0.18)'
    }
  };

  function degToCanvasRad(deg) {
    // 0° is straight up (-PI/2 in canvas coords), increasing clockwise
    return (deg - 90) * Math.PI / 180;
  }

  function createGaugeDiagram(canvas, options) {
    var opts = Object.assign({
      mode: 'dark',
      activeIndex: 1,          // φ₁ Implicaciones (θ = 60°)
      cycleFrames: false,
      cycleInterval: 6500,
      showLabels: true,
      showSer: true,
      showProjections: true,
      showAngleArc: true,
      showTicks: true,
      animate: true,
      speed: 1,
      frames: DEFAULT_FRAMES,
      onFrameChange: null
    }, options || {});

    var ctx = canvas.getContext('2d');
    var rafId = null;
    var startTime = performance.now();
    var targetIndex = ((opts.activeIndex % opts.frames.length) + opts.frames.length) % opts.frames.length;
    var currentDeg = opts.frames[targetIndex].deg;
    var lastSwitch = startTime;

    function configureDPI() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cssW = opts.size || canvas.clientWidth || canvas.width || 420;
      var cssH = opts.size || canvas.clientHeight || canvas.height || 420;
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: cssW, h: cssH };
    }

    function shortestDegLerp(from, to, factor) {
      var diff = ((to - from + 540) % 360) - 180;
      return (from + diff * factor + 360) % 360;
    }

    function render(now) {
      var dims = configureDPI();
      var w = dims.w;
      var h = dims.h;
      var cx = w / 2;
      var cy = h / 2;
      var pal = PALETTES[opts.mode] || PALETTES.dark;
      var t = ((now - startTime) / 1000) * opts.speed;

      if (opts.cycleFrames && (now - lastSwitch) > opts.cycleInterval) {
        targetIndex = (targetIndex + 1) % opts.frames.length;
        lastSwitch = now;
        if (typeof opts.onFrameChange === 'function') {
          opts.onFrameChange(targetIndex, opts.frames[targetIndex]);
        }
      }

      var targetDeg = opts.frames[targetIndex].deg;
      currentDeg = opts.animate ? shortestDegLerp(currentDeg, targetDeg, 0.055) : targetDeg;

      // Subtle living micro-oscillation (~0.35 deg) when settled on a frame
      var displayDeg = currentDeg + (opts.animate ? Math.sin(t * 0.9) * 0.35 : 0);
      var activeRad = degToCanvasRad(displayDeg);

      ctx.clearRect(0, 0, w, h);

      var outerR = Math.min(w, h) * 0.34;
      var innerR = outerR * 0.36;
      var axisExt = outerR * 1.24;

      // 1. Orthogonal Reference Axes (hairlines)
      ctx.save();
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = Math.max(1, outerR * 0.008);
      ctx.beginPath();
      ctx.moveTo(cx - axisExt, cy);
      ctx.lineTo(cx + axisExt, cy);
      ctx.moveTo(cx, cy - axisExt);
      ctx.lineTo(cx, cy + axisExt);
      ctx.stroke();
      ctx.restore();

      // 2. Subtle Degree Ticks around outer horizon
      if (opts.showTicks) {
        ctx.save();
        ctx.strokeStyle = pal.tick;
        ctx.lineWidth = Math.max(0.8, outerR * 0.006);
        for (var d = 0; d < 360; d += 15) {
          var r = degToCanvasRad(d);
          var isMajor = (d % 90 === 0);
          var len = isMajor ? outerR * 0.055 : outerR * 0.028;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(r) * (outerR - len * 0.5), cy + Math.sin(r) * (outerR - len * 0.5));
          ctx.lineTo(cx + Math.cos(r) * (outerR + len * 0.5), cy + Math.sin(r) * (outerR + len * 0.5));
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Outer Dashed Polar Ring & Inner Solid Ring
      ctx.save();
      ctx.strokeStyle = pal.outerDash;
      ctx.lineWidth = Math.max(1, outerR * 0.01);
      ctx.setLineDash([Math.max(3, outerR * 0.042), Math.max(3, outerR * 0.042)]);
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = pal.innerRing;
      ctx.lineWidth = Math.max(1, outerR * 0.009);
      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 4. Swept Angle Sector Arc from φ₀ (top) to active θ
      if (opts.showAngleArc && Math.abs(displayDeg) > 1.5) {
        var topRad = degToCanvasRad(0);
        var arcR = innerR * 1.48;
        ctx.save();
        ctx.fillStyle = pal.arcFill;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, arcR, topRad, activeRad, false);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.arcStroke;
        ctx.lineWidth = Math.max(1.1, outerR * 0.011);
        ctx.beginPath();
        ctx.arc(cx, cy, arcR, topRad, activeRad, false);
        ctx.stroke();
        ctx.restore();
      }

      // Active vector tip coordinates
      var vx = cx + Math.cos(activeRad) * outerR;
      var vy = cy + Math.sin(activeRad) * outerR;

      // 5. Orthogonal Dashed Projection Lines from active node to axes (iconic gaugelife.me detail!)
      if (opts.showProjections) {
        ctx.save();
        ctx.strokeStyle = pal.projDash;
        ctx.lineWidth = Math.max(1, outerR * 0.0095);
        ctx.setLineDash([Math.max(3, outerR * 0.032), Math.max(3, outerR * 0.032)]);
        ctx.beginPath();
        // Horizontal projection to Y-axis
        ctx.moveTo(vx, vy);
        ctx.lineTo(cx, vy);
        // Vertical projection to X-axis
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Tiny brass projection ticks on axes
        ctx.fillStyle = pal.accent;
        var ptR = Math.max(1.8, outerR * 0.018);
        ctx.beginPath();
        ctx.arc(cx, vy, ptR, 0, Math.PI * 2);
        ctx.arc(vx, cy, ptR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. Active Brass Radial Vector from Origin to Active Node
      ctx.save();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = Math.max(1.8, outerR * 0.019);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(vx, vy);
      ctx.stroke();
      ctx.restore();

      // 7. Origin Dot & Italic Serif "ser"
      ctx.save();
      ctx.fillStyle = pal.centerDot;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(2.6, outerR * 0.032), 0, Math.PI * 2);
      ctx.fill();

      if (opts.showSer) {
        var serSize = Math.max(12, Math.round(outerR * 0.16));
        ctx.font = 'italic 400 ' + serSize + 'px "Iowan Old Style", "Newsreader", Georgia, serif';
        ctx.fillStyle = pal.muted;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('ser', cx, cy + innerR * 0.42);
      }
      ctx.restore();

      // 8. Reference Frame Nodes (φ₀, φ₁, φ₂, φ₃)
      var nodeR = Math.max(3.5, outerR * 0.044);
      var labelDist = outerR + Math.max(16, outerR * 0.21);
      var labelSize = Math.max(12, Math.round(outerR * 0.145));

      for (var i = 0; i < opts.frames.length; i++) {
        var f = opts.frames[i];
        var frad = degToCanvasRad(f.deg);
        var nx = cx + Math.cos(frad) * outerR;
        var ny = cy + Math.sin(frad) * outerR;
        var degDiff = Math.abs(((displayDeg - f.deg + 540) % 360) - 180);
        var isActive = degDiff < 8;

        if (isActive) {
          // Soft brass aura
          ctx.save();
          var haloR = nodeR * (opts.animate ? (2.8 + 0.35 * Math.sin(t * 2.0)) : 2.6);
          var hg = ctx.createRadialGradient(nx, ny, nodeR * 0.3, nx, ny, haloR);
          hg.addColorStop(0, pal.accentGlow);
          hg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(nx, ny, haloR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = pal.accent;
          ctx.beginPath();
          ctx.arc(nx, ny, nodeR * 1.42, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.fillStyle = pal.nodeFill;
          ctx.strokeStyle = pal.nodeStroke;
          ctx.lineWidth = Math.max(1.4, outerR * 0.015);
          ctx.beginPath();
          ctx.arc(nx, ny, nodeR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        if (opts.showLabels) {
          var lx = cx + Math.cos(frad) * labelDist;
          var ly = cy + Math.sin(frad) * labelDist;
          ctx.save();
          ctx.font = (isActive ? '600 ' : '400 ') + labelSize + 'px "JetBrains Mono", ui-monospace, monospace';
          ctx.fillStyle = isActive ? pal.accent : pal.muted;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(f.symbol, lx, ly);
          ctx.restore();
        }
      }

      if (opts.animate) {
        rafId = requestAnimationFrame(render);
      }
    }

    render(performance.now());

    return {
      setActive: function (idx) {
        targetIndex = ((idx % opts.frames.length) + opts.frames.length) % opts.frames.length;
        lastSwitch = performance.now();
        if (!opts.animate) render(performance.now());
      },
      setMode: function (mode) {
        opts.mode = mode;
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

  global.GaugeLife = global.GaugeLife || {};
  global.GaugeLife.DEFAULT_FRAMES = DEFAULT_FRAMES;
  global.GaugeLife.createGaugeDiagram = createGaugeDiagram;
})(window);
