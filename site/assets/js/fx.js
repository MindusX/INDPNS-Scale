(function () {
  var c = document.getElementById("fx"); if (!c) return;
  var x = c.getContext("2d"), W, H, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size() { var d = devicePixelRatio || 1; W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); if (still) draw(0); }
  /* Streams from many models converge into one access point. */
  function draw(ms) {
    x.clearRect(0, 0, W, H);
    for (var i = 0; i < 14; i++) {
      var side = i % 2, sx = side ? W : 0, sy = (Math.floor(i / 2) + .5) * H / 7, ex = W / 2, ey = 120;
      var mx = side ? W * .7 : W * .3, p = (ms / 3200 + i * .137) % 1;
      x.beginPath(); x.moveTo(sx, sy); x.bezierCurveTo(mx, sy, mx, ey, ex, ey);
      x.setLineDash([]); x.lineWidth = 1; x.strokeStyle = "rgba(26,115,232,.13)"; x.stroke();
      var len = Math.hypot(ex - sx, ey - sy) * 1.15;
      x.setLineDash([36, len * 2]); x.lineDashOffset = 36 - p * len; x.lineWidth = 2.5; x.lineCap = "round"; x.strokeStyle = "rgba(26,115,232," + (.2 + .6 * p) + ")"; x.stroke();
    }
    x.setLineDash([]); x.fillStyle = "#1a73e8"; x.beginPath(); x.arc(W / 2, 120, 7, 0, 7); x.fill();
    var q = (ms / 1600) % 1; x.beginPath(); x.arc(W / 2, 120, 7 + q * 34, 0, 7); x.strokeStyle = "rgba(26,115,232," + (.4 * (1 - q)) + ")"; x.stroke();
    if (!still) requestAnimationFrame(draw);
  }
  addEventListener("resize", size); size(); if (!still) requestAnimationFrame(draw);
})();
