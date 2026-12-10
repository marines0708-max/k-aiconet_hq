/* PC scroll bar: one short gray bar (1cm), like the USAI Wallet app (2026-12-10).
   Hides the browser's own bar (white track, arrows) and draws a 1cm bar on the right edge.
   Drag it to scroll. Phones and tablets keep their own bar, so nothing changes there. */
(function () {
  if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;
  var PAD = 4;
  var css =
    "html,body{scrollbar-width:none;-ms-overflow-style:none}" +
    "html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}" +
    ".kc-thumb{position:fixed;top:0;right:3px;width:6px;height:1cm;border-radius:999px;" +
    "background:rgba(200,208,225,.42);z-index:9999;cursor:grab;touch-action:none;" +
    "transition:background-color .15s,opacity .2s;will-change:transform;opacity:0}" +
    ".kc-thumb:hover,.kc-thumb[data-drag='1']{background:rgba(200,208,225,.7)}" +
    ".kc-thumb[data-drag='1']{cursor:grabbing}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function init() {
    var el = document.scrollingElement || document.documentElement;
    var t = document.createElement("div");
    t.className = "kc-thumb";
    t.setAttribute("aria-hidden", "true");
    document.body.appendChild(t);
    var frame = 0;
    function m() {
      var view = window.innerHeight;
      return { max: el.scrollHeight - view, track: view - PAD * 2 - t.offsetHeight };
    }
    function draw() {
      frame = 0;
      var v = m();
      if (v.max <= 1 || v.track <= 0) { t.style.opacity = "0"; t.style.pointerEvents = "none"; return; }
      var r = Math.min(1, Math.max(0, el.scrollTop / v.max));
      t.style.opacity = "1";
      t.style.pointerEvents = "";
      t.style.transform = "translateY(" + Math.round(PAD + r * v.track) + "px)";
    }
    function sched() { if (!frame) frame = requestAnimationFrame(draw); }
    window.addEventListener("scroll", sched, { passive: true });
    window.addEventListener("resize", sched);
    if (window.ResizeObserver) new ResizeObserver(sched).observe(document.body);
    sched();
    var sy = 0, s0 = 0;
    t.addEventListener("pointerdown", function (e) {
      e.preventDefault(); sy = e.clientY; s0 = el.scrollTop;
      t.setPointerCapture(e.pointerId); t.dataset.drag = "1";
    });
    t.addEventListener("pointermove", function (e) {
      if (t.dataset.drag !== "1") return;
      var v = m(); if (v.track <= 0) return;
      window.scrollTo({ top: s0 + ((e.clientY - sy) / v.track) * v.max });
    });
    function up(e) { delete t.dataset.drag; if (t.hasPointerCapture(e.pointerId)) t.releasePointerCapture(e.pointerId); }
    t.addEventListener("pointerup", up);
    t.addEventListener("pointercancel", up);
  }
  if (document.body) init(); else document.addEventListener("DOMContentLoaded", init);
})();
