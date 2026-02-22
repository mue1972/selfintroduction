(function () {
  "use strict";

  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("section[id]");
  var header = document.querySelector(".sidebar");

  function setActiveNav() {
    var scrollY = window.pageYOffset;
    var windowMid = scrollY + window.innerHeight * 0.4;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute("id");

      if (windowMid >= top && windowMid < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  function initScrollAnimations() {
    var animated = document.querySelectorAll(".animate");
    if (!animated.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("on-screen");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    animated.forEach(function (el) {
      observer.observe(el);
    });
  }

  window.addEventListener("scroll", function () {
    setActiveNav();
  }, { passive: true });

  window.addEventListener("resize", setActiveNav);
  window.addEventListener("load", function () {
    setActiveNav();
    initScrollAnimations();
  });
})();
