// Fills the demo <video> from demo-config.js. If the address is empty or the file fails to load, shows a plain fallback.
(function () {
  var v = document.getElementById('demo-video'), fb = document.getElementById('demo-fallback');
  if (!v) return;
  function fallback() { v.hidden = true; if (fb) fb.hidden = false; }
  var u = window.DEMO_VIDEO_URL;
  if (!u) { fallback(); return; }
  v.addEventListener('error', fallback);
  v.src = u + '#t=0.1';   // the #t shows the first frame as the cover on iPhones too
})();
