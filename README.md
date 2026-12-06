# Personal Portfolio Website

A single-page personal portfolio website for Ghulam Mohiuddin, BSc (Hons) Computer Science (Cybersecurity) student at Asia Pacific University, Malaysia.

**Built by:** Ghulam Mohiuddin

**Level:** First-year beginner to intermediate. HTML, CSS and JavaScript only, no frameworks, no backend, no database. No photo is used, the site uses a custom SVG logo instead.

## What is new in v7 - Two new projects, location removed

- Two new web projects added to the Projects section: Phishing Spotter and Cyber Security Dashboard, both in HTML, CSS and JavaScript only. The stats now say 6 projects built and 6 GitHub repos.
- Kuala Lumpur and Malaysia were removed from the whole site, except in Education where Asia Pacific University (APU), Malaysia stays.

## What is new in v5 - No sticky header

- The top bar is no longer sticky. It scrolls away with the page now, so it does not stay on screen while you read.

## What is new in v4 - Logo Edition

- A custom logo was made as `logo.svg`: a gradient shield in cyan, purple and pink, with a circuit-style M mark inside, on a dark circle. No photo is used anywhere.
- The logo is used in the navigation bar, in the hero with a floating glow animation, as the browser favicon, and in the footer.
- The footer was rebuilt: logo, name, tagline, GitHub / LinkedIn / Email / Back to top links, and a short copyright line. The old "Built with HTML, CSS and JavaScript. No photo, just code." line was removed.
- SPUTNIK in Experience no longer lists a location, so it does not say Malaysia there.
- More polish: section headings now use a gradient, cards get a soft purple glow on hover, and the logo tilts and glows when you hover it.

## What is new in v3 - 3D Dynamic Edition

This version was rebuilt from scratch for a 3D, dynamic, mesmerising look:

- Animated particle starfield on a canvas, with dots that drift and connect like a network constellation
- Floating coloured orbs in the background, with a soft blur and float animation
- A rotating 3D cube in the hero, with GM and code symbols on its faces, made only with CSS 3D transforms
- Gradient animated name, and a typing effect that cycles through Cybersecurity Student, Python Builder, and Founder of SPUTNIK
- Glassmorphism cards, with a blur and a soft border
- 3D tilt on project, skill and experience cards, they follow your mouse
- Animated counters in the stats row, counting up to 4 projects, 3 languages and 4 GitHub repos
- Cursor glow that follows your mouse, magnetic-feel buttons, and a bouncing scroll-down arrow
- Scroll reveal, active nav highlighting, header shadow, and back to top link
- Reduced-motion support: animations are turned down if the user prefers reduced motion

## What it does

- Single-page site with About, Skills, Projects, Experience, Education and Contact sections
- Dark cyber theme, responsive so it works on phone and desktop
- Mobile menu that opens and closes with JavaScript
- Footer year that updates itself automatically
- Links to my GitHub projects and LinkedIn profile

## How to run it

No installation needed. Just open `index.html` in a browser, or serve the folder with Python:

```bash
python3 -m http.server 8000
```

Then open http://127.0.0.1:8000 in your browser.

Live site with GitHub Pages: https://mohiudin24.github.io/portfolio-website/

## Files

- `index.html` - all the content and structure of the page
- `style.css` - all the styling, 3D cube, orbs, gradient, glass cards and mobile layout
- `script.js` - the mobile menu, footer year, typing effect, counters, scroll reveal, active nav, 3D tilt, cursor glow and particle canvas, plain JavaScript only
- `logo.svg` - the custom logo, used in the nav, hero, favicon and footer
- `README.md` - this file

## How it works

1. **HTML** gives the page its structure: header, nav, main, section, article and footer, plus a canvas for the particles.
2. **CSS** gives it the 3D dynamic look. Colours are defined once in `:root`. The cube uses `transform-style: preserve-3d` and a `spinCube` keyframe. Cards use `backdrop-filter: blur` for glass, and a hover lift. A media query changes the layout on small screens.
3. **JavaScript** does the dynamic jobs: it toggles the mobile menu, writes the current year, types and deletes the roles in the hero, counts the stats up, uses `IntersectionObserver` to fade sections in, highlights the nav link on screen, tilts cards with mouse position, moves the cursor glow, and draws the particle network on the canvas with `requestAnimationFrame`.

## Projects linked from this site

- Password Strength Checker - https://github.com/mohiudin24/password-strength-checker
- File Integrity Checker - https://github.com/mohiudin24/file-integrity-checker
- Networking Flashcards & Quiz - https://github.com/mohiudin24/networking-flashcards-quiz
- Port Scanner - built and tested on localhost, GitHub repo coming soon
- Phishing Spotter - https://github.com/mohiudin24/phishing-spotter
- Cyber Security Dashboard - https://github.com/mohiudin24/cyber-dashboard

## What I learned building this

- Semantic HTML: header, nav, main, section, article and footer
- CSS variables, flexbox and grid, gradients, 3D transforms, keyframe animations and responsive design
- Plain JavaScript: `getElementById`, `addEventListener`, `classList.toggle`, `requestAnimationFrame`, canvas drawing, `IntersectionObserver` and mouse position maths
- How to make a site that feels alive, but still works on a phone and with reduced motion

## For LinkedIn

**Project title:** Personal Portfolio Website

**Description to paste on LinkedIn:**
Rebuilt my responsive portfolio website from scratch in HTML, CSS and JavaScript only, no frameworks, with a 3D dynamic design: animated particle network, rotating 3D cube, glass cards, 3D tilt on hover, typing effect and animated counters. It has About, Skills, Projects, Experience, Education and Contact sections, and links to my Python and web projects on GitHub.

**Skills:** HTML, CSS, JavaScript, Responsive Design, Web Development, CSS 3D, Canvas
