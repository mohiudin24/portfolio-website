// Portfolio Website - Ghulam Mohiuddin, v3 - 3D Dynamic Edition
// Rebuilt from scratch. No photo used.
// Plain JavaScript, no libraries. Jobs:
// 1. Mobile menu
// 2. Footer year
// 3. Particle starfield canvas with connecting lines
// 4. 3D tilt on cards when you move the mouse
// 5. Animated counters, scroll reveal, active nav, cursor glow, typing effect

document.addEventListener("DOMContentLoaded", function () {

  // --- Mobile menu ---
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // --- Footer year ---
  document.getElementById("year").textContent = new Date().getFullYear();

  // --- Header shadow ---
  var header = document.getElementById("header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 10);
  });

  // --- Typing effect: cycles through 3 roles ---
  var typingEl = document.getElementById("typing");
  var roles = [
    "Cybersecurity & Digital Forensics Student",
    "Python Builder",
    "Founder of SPUTNIK"
  ];
  var roleIndex = 0, charIndex = 0, deleting = false;
  function typeLoop() {
    var current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 55);
    } else {
      charIndex--;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
      setTimeout(typeLoop, 28);
    }
  }
  typeLoop();

  // --- Animated counters for the stats ---
  var counters = document.querySelectorAll(".count");
  counters.forEach(function (counter) {
    var target = parseInt(counter.getAttribute("data-count"), 10);
    var start = null;
    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / 900, 1);
      counter.textContent = Math.round(target * progress);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // --- Scroll reveal ---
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
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  // --- Active nav link ---
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = document.querySelectorAll(".nav-links a");
  window.addEventListener("scroll", function () {
    var current = "";
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 120) current = section.getAttribute("id");
    });
    navAnchors.forEach(function (anchor) {
      anchor.classList.toggle("active", anchor.getAttribute("href") === "#" + current);
    });
  });

  // --- 3D tilt: cards follow your mouse ---
  // For each .tilt element, work out where the mouse is inside it
  // and rotate it a little on the X and Y axes. Reset on mouse leave.
  document.querySelectorAll(".tilt").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = "perspective(800px) rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 10) + "deg) translateY(-4px)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });

  // --- Cursor glow follows the mouse ---
  var glow = document.getElementById("cursorGlow");
  window.addEventListener("mousemove", function (e) {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });

  // --- Particle starfield ---
  // Small dots drift slowly and draw a faint line when they are close.
  // This is the network / constellation effect in the background.
  var canvas = document.getElementById("stars");
  var ctx = canvas.getContext("2d");
  var particles = [];
  var PARTICLE_COUNT = 70;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  for (var i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.6
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 212, 255, 0.7)";
      ctx.fill();
    });
    // Connect close particles with a faint line
    for (var a = 0; a < particles.length; a++) {
      for (var b = a + 1; b < particles.length; b++) {
        var dx = particles[a].x - particles[b].x;
        var dy = particles[a].y - particles[b].y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.strokeStyle = "rgba(0, 212, 255, " + (0.12 * (1 - dist / 120)) + ")";
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
});
