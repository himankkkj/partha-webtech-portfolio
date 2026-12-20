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
})();
