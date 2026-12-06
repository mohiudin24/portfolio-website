# Personal Portfolio Website

A single-page personal portfolio website for Ghulam Mohiuddin, BSc (Hons) Computer Science (Cybersecurity) student at Asia Pacific University, Malaysia.

**Built by:** Ghulam Mohiuddin

**Level:** First-year beginner. HTML, CSS and JavaScript only, no frameworks, no backend, no database.

## What it does

- Single-page site with About, Skills, Projects, Experience and Contact sections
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

## Files

- `index.html` - all the content and structure of the page
- `style.css` - all the styling, colours and the mobile layout
- `script.js` - the mobile menu and the footer year, plain JavaScript only
- `README.md` - this file

## How it works

1. **HTML** gives the page its structure: header, hero, sections and footer.
2. **CSS** gives it the dark cyber look. Colours are defined once in `:root` at the top of `style.css`, so they are easy to change. A media query at the bottom changes the layout on small screens.
3. **JavaScript** does two small jobs: it toggles the `open` class on the mobile menu when the button is clicked, and it writes the current year into the footer with `new Date().getFullYear()`.

## Projects linked from this site

- Password Strength Checker - https://github.com/mohiudin24/password-strength-checker
- File Integrity Checker - https://github.com/mohiudin24/file-integrity-checker

## What I learned building this

- Semantic HTML: header, nav, main, section, article and footer
- CSS variables, flexbox and grid, and responsive design with media queries
- Plain JavaScript: `getElementById`, `addEventListener` and `classList.toggle`
- How to make a site that works on a phone as well as on a desktop

## For LinkedIn

**Project title:** Personal Portfolio Website

**Description to paste on LinkedIn:**
Built a responsive single-page portfolio website with HTML, CSS and JavaScript only, no frameworks. Dark cyber theme, with About, Skills, Projects, Experience and Contact sections, a mobile menu and an auto-updating footer year. It links to my Python projects on GitHub.

**Skills:** HTML, CSS, JavaScript, Responsive Design, Web Development
