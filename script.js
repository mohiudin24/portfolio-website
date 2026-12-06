// Portfolio Website - Ghulam Mohiuddin, v2
// Plain JavaScript, no libraries. Four small jobs:
// 1. Open / close the mobile menu
// 2. Put the current year in the footer
// 3. Highlight the nav link for the section on screen
// 4. Fade sections in as you scroll to them

document.addEventListener("DOMContentLoaded", function () {

  // --- Mobile menu ---
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  var links = navLinks.querySelectorAll("a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // --- Footer year ---
  document.getElementById("year").textContent = new Date().getFullYear();

  // --- Header shadow on scroll ---
  var header = document.getElementById("header");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 10) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // --- Reveal sections on scroll ---
  // IntersectionObserver watches each .reveal section and adds
  // .visible when it comes into view. That triggers the CSS fade.
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    // Fallback for very old browsers: just show everything.
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  // --- Highlight the active nav link ---
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = document.querySelectorAll(".nav-links a");
  window.addEventListener("scroll", function () {
    var current = "";
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute("id");
      }
    });
    navAnchors.forEach(function (anchor) {
      if (anchor.getAttribute("href") === "#" + current) {
        anchor.classList.add("active");
      } else {
        anchor.classList.remove("active");
      }
    });
  });
});
