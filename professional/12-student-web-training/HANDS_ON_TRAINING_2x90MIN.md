# Personal Website, Dynamic CV & Photo Profile on GitHub Pages
**(2 Self-Paced / 90-Minute Hands-On Modules • Open Courseware • Zero Prior Coding Needed)**

**Instructors & Live Case Studies:**
- **Mukhamad Suhermanto** — [suhermantom.github.io](https://suhermantom.github.io) *(Engineering Portal, `cv_suhermantom.typ` Dual-View Typst CV & Interactive Courses with Python Code)*
- **Alfu Laily, PhD** — [alfulaily.github.io](https://alfulaily.github.io) *(Public Health Academic Dossier, `cv_laily.typ` Dynamic CV with Clickable DOIs & Lab Mentorships)*

**Target Audience:** Undergraduate & graduate students, postdocs, lecturers, teachers, and professionals (any field) with **zero prior coding experience**.
**Why GitHub Pages (`username.github.io`) Instead of Wix / WordPress?** It is **100% free forever with zero ads**, avoids `wixsite.com`/`wordpress.com` subdomains that signal unpaid templates, gives you full ownership of Typst PDFs, clickable DOI links, and Python course pages, and elevates professional public perception.

---

## Course Folder Structure (`professional/12-student-web-training/`)

```text
12-student-web-training/
├── index.html                               <-- Integrated Course Hub
├── HANDS_ON_TRAINING_2x90MIN.md             <-- This course manual + Typst cheat sheet
├── SETUP_GUIDE.md                           <-- Beginner install tutorial (GitHub, VS Code, Typst, Git, Python)
├── presentation/
│   ├── index.html                           <-- Presentations Hub (web slides + .pptx downloads)
│   ├── session1.html                        <-- Session 1 web slides (28 slides • 3 Goals, AI+Overleaf SVG, ME 200 & Theme Edit)
│   ├── session2.html                        <-- Session 2 web slides (32 slides • Scratch-to-Live SVG, Slide 4 Playbook, convert_to_webp.py & Photo Build)
│   ├── Session1_Personal_Web_and_Dynamic_CV.pptx
│   ├── Session2_Photo_Profile_and_Portfolio.pptx
│   ├── screenshots/                         <-- Step-by-step SVGs & live case study screenshots
│   └── deck.css / deck.js                   <-- Shared 16:9 slide engine
├── session2-narrative-photography-prep/
│   └── index.html                           <-- Companion 14-slide Narrative Photography Prep deck
└── student-starter-template/
    ├── .nojekyll
    ├── index.html                           <-- Main page (hero + Dynamic CV + DOI pills + Courses/Lab)
    ├── assets/css/themes/                   <-- 5 switchable themes (classic, minimal, midnight, sunset, forest)
    ├── cv/cv_student.typ, Student_CV.pdf    <-- Upgraded Typst CV modeled on cv_suhermantom & cv_laily
    └── creative/index.html, web_optimized/  <-- Photo Profile gallery + craft notes
```

---

## Schedule Overview (2 × 90-Minute Modules)

| Session | Duration | Theme | Core Focus & Deliverable |
| :--- | :--- | :--- | :--- |
| **Session 1** | **90 min** | **Personal Website &amp; Dynamic CV (3 Main Goals)** | **(1) Install Software/Tools** (GitHub, VS Code, Tinymist Typst, Git, Python); **(2) Create/Modify Typst + HTML CV** (upfront AI + Overleaf SVG workflow, `cv_suhermantom.typ` &amp; `cv_laily.typ` helpers, clickable DOIs, simultaneous sync per `Alfu_Laily_PhD_github.io-project`, **ME 200 Thermodynamics I** showcase &amp; practical theme edit); **(3) Publish to GitHub Pages**. |
| **Session 2** | **90 min** | **Photography Portfolio (Standalone • Multi-Format)** | Full standalone tool onboarding (GitHub, VS Code, Git, Python, Pillow), flexible folder categories (portraits, travel, lab, or `suhermantom_creative/` benchmark `-96.7%` WebP), **5 gallery formats** (*Masonry*, *Bento*, *Story Feed*, *Polaroid*, *Two-Pillar Editorial*) + custom AI option, native `<dialog>` lightbox, and launching a new site or pushing updates with raw JPEGs excluded. |

**Pre-module setup (40–60 min):** Follow [SETUP_GUIDE.md](./SETUP_GUIDE.md) to set up GitHub, VS Code + Tinymist Typst & Live Server, Git Bash, and Python 3 + Pillow.

---

## Step-by-Step Typst CV Editing Cheat Sheet (`cv/cv_student.typ`)

Our starter template combines the exact production helpers used in `cv_suhermantom.typ` and `cv_laily.typ`:

1. **Page Geometry & Global Link Accent Color:**
   - Uses `#set page(paper: "us-letter", margin: 1.25cm)`, `Libertinus Serif 10pt`, `leading: 4.5pt`, and `#show link: set text(fill: rgb("#881337"))` so every email, ORCID, website, and DOI link pops in burgundy accent.
2. **Centered Header + Escaping `@`:**
   - Inside display brackets `[...]`, **always escape `@` as `\@`**:
     `#link("mailto:msuherma@purdue.edu")[msuherma\@purdue.edu] #sym.space.en #sym.diamond.filled #sym.space.en #link("https://suhermantom.github.io")[suhermantom.github.io]`
3. **Education & Positions (`#cv_entry` + `#h(1fr)` + `#underline`):**
   - Put `[University Name #h(1fr) 4.00/4.00 | PhD]` in the title argument to flush-right align your GPA & degree automatically, separate entries with `#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))`, use `_Italic lead-in:_` labels (`cv_suhermantom.typ`), and `#underline[key phrases]` (`cv_laily.typ`).
4. **Shaded Bands (`#gray_cv_entry`) & Multi-Column Grids:**
   - Alternate `true` and `false` as the 5th argument of `#gray_cv_entry(...)` for subtle zebra-striped Achievements, Teaching, and Service blocks.
   - Use `#grid(columns: (auto, 1fr), ...)` for Skills, `#grid(columns: (1fr, 1fr), ...)` for Reviewers, `#columns(2, gutter: 1em)[... #colbreak() ...]` for Training, and 5-column `#grid` for Languages.
5. **Publications (`#striped_list`), Bold Years & Clickable DOIs:**
   - Wrap Publications in `#[ #show enum: striped_list; #show list: striped_list; #show regex("( |-)20\d{2}\b"): it => [#it.text.at(0)#strong[#it.text.slice(1)]] ... ]`.
   - Separate `=== Under review` from `=== Published` (`cv_laily.typ`), bold your own surname (`*Suhermanto M*` / `*Laily A*`), and append `#link("https://doi.org/YOUR_DOI")[doi: YOUR_DOI]` — mirrored on the web via `<a class="doi-pill" href="https://doi.org/YOUR_DOI">doi: YOUR_DOI</a>`.

---

## Core Local & GitHub Pages Workflow

1. **VS Code Side-by-Side Editing:** Open `cv/cv_student.typ` with Tinymist preview (`Ctrl + K V`) next to `index.html` (`Ctrl + \`), then test at `http://localhost:8090` via `python -m http.server 8090`.
2. **Initial Launch:** Create public repository `<username>.github.io` → upload the **contents inside** `student-starter-template/` (including `.nojekyll`) → **Settings → Pages → Deploy from a branch (`main` / `(root)`) → Save**.
3. **Revisions & Troubleshooting:** Keep filenames strictly **lowercase** (`photo_01.webp`), check **Actions → pages build and deployment** for a green checkmark, and use `Ctrl + F5` (`Cmd + Shift + R` on Mac) to clear cached PDFs/CSS.
