// A guide's contents (/desk/): folded on a phone, open beside the text on a wider screen, with the section being read marked.
(function () {
  "use strict";
  var box = document.querySelector(".guide-contents");
  if (!box) return;
  var narrow = window.matchMedia("(max-width: 899px)");
  function fold() { box.open = !narrow.matches; }
  fold();
  narrow.addEventListener("change", fold);
  var links = {};
  box.querySelectorAll("a").forEach(function (link) {
    links[link.getAttribute("href").slice(1)] = link;
    link.addEventListener("click", function () { if (narrow.matches) box.open = false; mark(link); });
  });
  function mark(link) {
    box.querySelectorAll("[aria-current]").forEach(function (a) { a.removeAttribute("aria-current"); });
    link.setAttribute("aria-current", "true");
  }
  if (links[location.hash.slice(1)]) mark(links[location.hash.slice(1)]);
})();
