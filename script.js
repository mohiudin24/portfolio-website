// Portfolio Website - Ghulam Mohiuddin
// Plain JavaScript, no libraries. Only two small jobs:
// 1. Open / close the mobile menu
// 2. Put the current year in the footer

// Wait until the page has loaded, then find the elements we need.
document.addEventListener("DOMContentLoaded", function () {

  // --- Mobile menu ---
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", function () {
    // .open is the class that shows the menu on small screens (see style.css)
    navLinks.classList.toggle("open");
  });

  // Close the menu when a link is tapped, so the page is not left covered.
  var links = navLinks.querySelectorAll("a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
    });
  });

  // --- Footer year ---
  // new Date().getFullYear() gives 2026, 2027, and so on, automatically.
  document.getElementById("year").textContent = new Date().getFullYear();
});
