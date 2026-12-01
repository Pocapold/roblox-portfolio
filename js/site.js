(function () {
  // Lightbox for every still marked .z with data-full
  var stills = Array.prototype.slice.call(document.querySelectorAll(".z[data-full]"));
  var lb = document.getElementById("lb");
  var img = document.getElementById("lb-img");
  var cap = document.getElementById("lb-cap");
  var cur = 0, opener = null;

  function label(el) {
    var s = el.querySelector("span");
    var i = el.querySelector("img");
    return (s && s.textContent) || (i && i.alt) || "";
  }
  function show(i) {
    cur = (i + stills.length) % stills.length;
    img.src = stills[cur].getAttribute("data-full");
    img.alt = stills[cur].querySelector("img").alt;
    cap.textContent = label(stills[cur]) + "  ·  " + (cur + 1) + " / " + stills.length;
  }
  function open(i) {
    opener = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }
  function close() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  stills.forEach(function (el, i) { el.addEventListener("click", function () { open(i); }); });
  document.getElementById("lb-prev").onclick = function () { show(cur - 1); };
  document.getElementById("lb-next").onclick = function () { show(cur + 1); };
  document.getElementById("lb-close").onclick = close;
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });

  // Ruins turntable viewer
  var viewer = document.querySelector("[data-viewer]");
  if (viewer) {
    var stage = viewer.querySelector("[data-stage]");
    var vcap = viewer.querySelector("[data-cap]");
    var stillBtn = viewer.querySelector("[data-stillbtn]");
    var buttons = viewer.querySelectorAll(".viewer-list button");
    var currentStill = "ru_b01";
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(buttons, function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        stage.src = "vid/" + b.getAttribute("data-v") + ".mp4";
        currentStill = b.getAttribute("data-still");
        vcap.textContent = b.textContent.replace(/^(B\d\d)/, "$1 ");
        var p = stage.play();
        if (p && p.catch) p.catch(function () {});
      });
    });
    stillBtn.addEventListener("click", function () {
      opener = stillBtn;
      img.src = "img/" + currentStill + ".jpg";
      img.alt = vcap.textContent;
      cap.textContent = vcap.textContent;
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      document.getElementById("lb-close").focus();
    });
  }

  // Only one video plays at a time
  var vids = document.querySelectorAll("video");
  Array.prototype.forEach.call(vids, function (v) {
    v.addEventListener("play", function () {
      Array.prototype.forEach.call(vids, function (o) { if (o !== v) o.pause(); });
    });
  });
})();
