# Likitha V — Developer Portfolio

A modern, dark-themed, glassmorphism personal portfolio built with **pure HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build tools.

## 📁 Project Structure

```
portfolio/
│── index.html          → single-page site (all sections)
│
├── css/
│     style.css         → design tokens, layout, components
│     responsive.css    → breakpoints (tablet / mobile)
│
├── js/
│     script.js         → typing effect, scroll-spy, skill bars,
│                          counters, particle bg, form validation,
│                          project filter, cursor, back-to-top…
│
├── images/
│     profile.jpg          → profile photo
│     project1-4.png       → project card placeholders
│
├── assets/
│     resume.pdf        → downloadable resume (source PDF)
│
└── README.md
```

## ▶️ How to Run

**Option 1 — Just open it**
Double-click `index.html` to open it directly in any modern browser.

**Option 2 — Local server (recommended, for smoothest font/asset loading)**

```bash
# Python
python3 -m http.server 8000

# Node (if you have npx)
npx serve .
```

Then visit `http://localhost:8000` in your browser.

## 🎨 Design

- **Theme:** Dark, glassmorphism, gradient accents
- **Palette:** `#0f172a` · `#111827` · `#38bdf8` · `#6366f1` · white
- **Type:** Space Grotesk (display) · Inter (body) · JetBrains Mono (code/labels)
- **Signature element:** a "deploy pipeline" motif — an animated terminal in the hero, a Kubernetes-node-style particle network background, and pipeline-style timeline nodes — tying the visuals to the DevOps subject matter.

## ✨ Features

- Scroll progress bar, scroll-spy nav, smooth-scroll anchors, back-to-top button
- Typing animation (hero role + terminal command sequence)
- Animated skill bars & counters (trigger on scroll)
- Category tabs for skills, filterable project grid
- Custom cursor + ambient mouse glow (auto-disabled on touch devices)
- Reduced-motion support (`prefers-reduced-motion`) and keyboard-visible focus states
- Fully responsive: desktop → laptop → tablet → mobile, no horizontal scroll
- Client-side contact form validation (name / email / subject / message)
- Lazy-loaded images, semantic HTML, SEO meta tags

## ✏️ Customizing

- **Content:** edit the text directly inside `index.html` — every section is commented.
- **Colors/fonts/spacing:** edit the CSS custom properties at the top of `css/style.css` (`:root { … }`).
- **Resume file:** replace `assets/resume.pdf` with an updated PDF (keep the same filename, or update the `href` in `index.html`).
- **Project images:** replace `images/project1.png` … `project4.png` with real screenshots (same filenames, or update `src` attributes).
- **Contact form:** the form validates on the client only. To actually receive messages, connect it to a backend endpoint, a form service (e.g. Formspree), or change the submit handler in `js/script.js` to POST somewhere.

## 🌐 Browser Support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses CSS `backdrop-filter`, custom properties, and `IntersectionObserver` — all widely supported.

---

Built with care. No React, no Bootstrap, no Tailwind — just HTML, CSS & JS.
