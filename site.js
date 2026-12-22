(function () {
  "use strict";
  // Inside Google Sites (an iframe) hide this site's own menu and footer.
  try { if (window.self !== window.top) document.documentElement.classList.add("framed"); }
  catch (e) { document.documentElement.classList.add("framed"); }

  var bar = document.getElementById("bar");
  var btn = document.getElementById("menu");
  if (btn) btn.addEventListener("click", function () {
    var open = bar.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Assignment page: file list loads code; "Run it" starts the program below.
  document.querySelectorAll(".codebox").forEach(function (box) {
    var code = box.querySelector("code");
    var files = box.querySelectorAll("[data-src]");
    function show(btn) {
      files.forEach(function (f) { f.setAttribute("aria-selected", f === btn ? "true" : "false"); });
      code.textContent = "Loading...";
      fetch(btn.dataset.src).then(function (r) { return r.text(); })
        .then(function (t) { code.textContent = t; box.querySelector("pre").scrollTop = 0; })
        .catch(function () { code.textContent = "Could not load " + btn.dataset.src; });
    }
    files.forEach(function (f) { f.addEventListener("click", function () { show(f); }); });
    if (files.length) show(files[0]);
  });
  document.querySelectorAll("[data-run]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var stage = btn.closest(".body").querySelector(".stage");
      stage.hidden = false;
      stage.querySelector("iframe").src = btn.dataset.run + "?run=" + Date.now();
      btn.textContent = "Restart";
      stage.scrollIntoView({ block: "start" });
    });
  });
})();
