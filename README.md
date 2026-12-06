# Personal Portfolio Website

A single-page personal portfolio website for Ghulam Mohiuddin, BSc (Hons) Computer Science (Cybersecurity) student at Asia Pacific University, Malaysia.

**Built by:** Ghulam Mohiuddin

**Level:** First-year beginner. HTML, CSS and JavaScript only, no frameworks, no backend, no database.

## What is new in v2

- Hero with an avatar badge, a gradient name, and a stats row (4 projects, 3 languages, 4 GitHub repos)
- All 4 projects shown, including Networking Flashcards & Quiz and the Port Scanner
- New Education section, with APU and Gulf Pakistan English School
- Skill bars, language badges, and an "Open to internships" badge with a green dot
- Cards lift on hover, sections fade in as you scroll, and the nav link for the section on screen is highlighted
- Back to top link, better focus styles for keyboard users, and a cleaner mobile menu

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

## Files

- `index.html` - all the content and structure of the page
- `style.css` - all the styling, colours and the mobile layout
- `script.js` - the mobile menu, footer year, header shadow, scroll reveal and active nav link, plain JavaScript only
- `README.md` - this file

## How it works

1. **HTML** gives the page its structure: header, nav, main, section, article and footer.
2. **CSS** gives it the dark cyber look. Colours are defined once in `:root` at the top of `style.css`, so they are easy to change. A media query at the bottom changes the layout on small screens. Cards use a hover lift, and `.reveal` sections start faded and become visible with CSS.
3. **JavaScript** does four small jobs: it toggles the `open` class on the mobile menu, writes the current year into the footer, adds a shadow to the header when you scroll, and uses `IntersectionObserver` to add `.visible` to sections as they come into view. It also highlights the nav link for the section on screen.

## Projects linked from this site

- Password Strength Checker - https://github.com/mohiudin24/password-strength-checker
- File Integrity Checker - https://github.com/mohiudin24/file-integrity-checker
- Networking Flashcards & Quiz - https://github.com/mohiudin24/networking-flashcards-quiz
- Port Scanner - built and tested on localhost, GitHub repo coming soon

## What I learned building this

- Semantic HTML: header, nav, main, section, article and footer
- CSS variables, flexbox and grid, gradients, hover effects and responsive design with media queries
- Plain JavaScript: `getElementById`, `addEventListener`, `classList.toggle`, `scrollY` and `IntersectionObserver`
- How to make a site that works on a phone as well as on a desktop, and is easier to use with a keyboard

## For LinkedIn

**Project title:** Personal Portfolio Website

**Description to paste on LinkedIn:**
Built a responsive single-page portfolio website with HTML, CSS and JavaScript only, no frameworks. Dark cyber theme, with About, Skills, Projects, Experience, Education and Contact sections, a mobile menu, scroll reveal, active nav highlighting and an auto-updating footer year. It links to my Python and web projects on GitHub.

**Skills:** HTML, CSS, JavaScript, Responsive Design, Web Development
