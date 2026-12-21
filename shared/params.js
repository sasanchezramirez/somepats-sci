/* ==========================================================================
   Viendo Operadores — URL Parameter & Scene Config Helper
   Allows customizing any OBS Browser Source via URL query params:
     ?title=...&chapter=...&sym=...&mins=5&mode=dark&node=1&cam=br
   ========================================================================== */

(function (global) {
  'use strict';

  function getParams() {
    var sp = new URLSearchParams(window.location.search);
    return {
      get: function (key, fallback) {
        var v = sp.get(key);
        return v !== null && v !== '' ? v : fallback;
      },
      getNumber: function (key, fallback) {
        var v = sp.get(key);
        if (v === null || v === '') return fallback;
        var n = Number(v);
        return Number.isFinite(n) ? n : fallback;
      },
      getBool: function (key, fallback) {
        var v = sp.get(key);
        if (v === null || v === '') return fallback;
        return v === '1' || v === 'true' || v === 'yes' || v === 'on';
      }
    };
  }

  function applyMode(params) {
    var raw = (params.get('mode', 'dark') || 'dark').toLowerCase();
    var mode = (raw === 'light' || raw === 'papel') ? 'light' : 'dark';
    document.documentElement.setAttribute('data-mode', mode);
    document.documentElement.setAttribute('data-palette', mode === 'light' ? 'papel' : 'graphite');
    return mode;
  }

  /**
   * Scales a fixed 1920x1080 stage cleanly to fit any preview iframe or window,
   * while remaining 1:1 pixel exact when loaded at 1920x1080 in OBS Studio.
   */
  function fitStage(stageEl) {
    if (!stageEl) return;
    function update() {
      var vw = window.innerWidth;
      var vh = window.innerHeight;
      var scale = Math.min(vw / 1920, vh / 1080);
      stageEl.style.transformOrigin = 'top left';
      stageEl.style.transform = 'scale(' + scale + ')';
      var offsetX = (vw - 1920 * scale) / 2;
      var offsetY = (vh - 1080 * scale) / 2;
      stageEl.style.position = 'fixed';
      stageEl.style.left = offsetX + 'px';
      stageEl.style.top = offsetY + 'px';
    }
    update();
    window.addEventListener('resize', update);
  }

  global.ViendoOps = global.ViendoOps || {};
  global.ViendoOps.getParams = getParams;
  global.ViendoOps.applyMode = applyMode;
  global.ViendoOps.fitStage = fitStage;
})(window);
