// ============================================================================
// Dynamic Academic CV Template — Adapted from cv_suhermantom.typ & cv_laily.typ
// Open in VS Code with Tinymist Typst (Preview: Ctrl+K V / Cmd+K V) OR typst.app
// Edit ONLY inside quotes ("...") and content brackets ([...])!
// ============================================================================

// STEP 1: Page Geometry, Font & Typography
#set page(
  paper: "us-letter",
  margin: 1.25cm,
)

#set text(
  font: "Libertinus Serif",
  size: 10pt,
  hyphenate: false,
)

// Tight spacing for crisp 2-3 page density (from cv_suhermantom.typ & cv_laily.typ)
#set list(spacing: 4pt)
#set par(leading: 4.5pt, justify: true)

// STEP 2: Heading Styles & Global Link Accent Color
// Level-1 (= SECTION): Bold uppercase + full-width rule
#show heading.where(level: 1): it => block(width: 100%)[
  #v(2pt)
  #set align(left)
  #set text(font: "Libertinus Serif", size: 1.2em, weight: "bold")
  #upper(it.body)
  #v(-1em) #line(length: 100%, stroke: 1pt + black)
]

// Level-2 (== SUBSECTION): Bold 11pt subheading
#show heading.where(level: 2): it => block(width: 100%)[
  #v(1.5pt)
  #set align(left)
  #set text(font: "Libertinus Serif", size: 11pt, weight: "bold", style: "normal")
  #it.body
]

// Level-3 (=== Status): Italic accent subheading (e.g., Under review / Published)
#show heading.where(level: 3): it => block(width: 100%, above: 5pt, below: 3pt)[
  #set align(left)
  #set text(font: "Libertinus Serif", size: 10pt, weight: "bold", style: "italic", fill: rgb("#881337"))
  #it.body
]

// Global clickable link accent color (makes DOIs, email, ORCID & website stand out)
#show link: set text(fill: rgb("#881337"))

// STEP 3: Centered Header Block (TIP: Escape '@' as '\@' inside [...]!)
#align(center)[
  #v(-15pt)
  #set text(font: "Libertinus Serif", size: 18pt, weight: "bold")
  Mukhamad Suhermanto
  #v(-16pt)
  #set text(weight: "medium", size: 10pt)
  #pad(x: 0em)[
    #link("mailto:msuherma@purdue.edu")[msuherma\@purdue.edu]
    #sym.space.en #sym.diamond.filled #sym.space.en
    #link("https://suhermantom.github.io")[suhermantom.github.io]
    #sym.space.en #sym.diamond.filled #sym.space.en
    #link("https://orcid.org/0000-0003-1871-280X")[ORCID: 0000-0003-1871-280X]
  ]
]

// ── Reusable Layout Helpers (Do not edit unless customizing layout) ─────────
#let cv_entry(date, title, subtitle, description) = {
  block(width: 100%, breakable: true, below: 0.3em)[
    #if title != "" and subtitle != "" [
      #strong[#title] \
      #emph[#subtitle] #h(1fr) #date
    ] else if title != "" and subtitle == "" [
      #strong[#title] #h(1fr) #date
    ] else if title == "" and subtitle != "" [
      #emph[#subtitle] #h(1fr) #date
    ] else [
      #h(1fr) #date
    ]
    #if description != "" and description != [] [
      #description
    ]
  ]
}

#let gray_cv_entry(date, title, subtitle, description, is_gray) = {
  let bg = if is_gray { luma(245) } else { none }
  block(fill: bg, inset: (x: 4pt, y: 2pt), outset: 0pt, width: 100%, radius: 2pt, below: 0.2em, breakable: true)[
    #if title != "" and subtitle != "" [
      #strong[#title] \
      #emph[#subtitle] #h(1fr) #date
    ] else if title != "" and subtitle == "" [
      #strong[#title] #h(1fr) #date
    ] else if title == "" and subtitle != "" [
      #emph[#subtitle] #h(1fr) #date
    ] else [
      #h(1fr) #date
    ]
    #if description != "" and description != [] [\ #description]
  ]
}

// Alternates light-gray and white bands across numbered lists & bullets
#let striped_list(it) = {
  let numbered = it.func() == enum
  for (i, item) in it.children.enumerate() {
    let marker = if numbered {
      let n = if item.has("number") and type(item.number) == int { item.number } else { i + 1 }
      [#n.]
    } else { [•] }
    block(
      fill: if calc.even(i) { luma(245) } else { none },
      inset: (x: 4pt, y: 2pt),
      outset: 0pt,
      width: 100%,
      radius: 2pt,
      above: 0.2em,
      below: 0.2em,
      breakable: true,
      grid(
        columns: (1.4em, 1fr),
        column-gutter: 0.5em,
        align(right, marker), item.body,
      ),
    )
  }
}

// STEP 4: Education (Use #h(1fr) to right-align GPA | Degree cleanly)
= EDUCATION

#cv_entry(
  "2018 - Present",
  [Purdue University, West Lafayette, Indiana, USA #h(1fr) 3.85/4.00 | PhD Candidate],
  "School of Sustainability Engineering & Environmental Engineering (SEE)\nMajor: Environmental and Ecological Engineering",
  [
    \
    Research areas: quantitative sustainability (#underline[Life Cycle Assessment]), dynamic #underline[Material Flow Analysis], and Python-aided thermal systems. \
    _Note:_ Replace these sample entries with your own degrees, GPAs, and advisors.
  ],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2014 - 2016",
  [Kocaeli University, Izmit, Kocaeli, Turkiye #h(1fr) 3.49/4.00 | M.Eng],
  "School of Engineering\nMajor: Automotive Engineering",
  [],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2008 - 2013",
  [State University of Malang, Malang, East Java, Indonesia #h(1fr) 3.73/4.00 | B.Ed],
  "School of Engineering Education\nMajor: Automotive Engineering Education",
  [],
)

// STEP 5: Experience & Campus Positions (Use _Italic lead-in:_ and #underline[keywords])
= PROFESSIONAL POSITIONS

#cv_entry(
  "2021 - Present",
  "Purdue University - School of Mechanical Engineering",
  "Teaching Assistant & Lead Teaching Assistant, ME 200 Thermodynamics I",
  [
    - _Courseware & Open Textbooks:_ Authored interactive HTML/Python thermodynamics modules, #underline[Manim animations], and downloadable #underline[Jupyter notebooks].
    - _Lead TA Management:_ Coordinated 6–13 teaching assistants per semester, standardized grading rubrics, and organized exam logistics.
  ],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2024 - 2025",
  "Purdue University - Asian American and Asian Resource and Cultural Center",
  "Graduate Assistant (Multimedia & Web Workflow)",
  [
    - _Web Training & Curriculum:_ Designed hands-on #underline[GitHub Pages & Typst CV] training modules and multimedia workflows.
  ],
)

// STEP 6: Shaded Achievements (Toggle true / false for zebra striping)
= ACHIEVEMENTS

#gray_cv_entry(
  "2022",
  "Best PhD Presenter",
  "International Symposium on Sustainable Systems and Technology (ISSST), Pittsburgh, PA",
  "Recognized for doctoral research in quantitative sustainability and thermal systems.",
  true,
)
#gray_cv_entry(
  "2018 - 2021",
  "Fulbright Scholarship for PhD Program",
  "Purdue University",
  "Three-year doctoral fellowship funded by the Fulbright Foundation.",
  false,
)
#gray_cv_entry(
  "2013 - 2016",
  "YTB Turkish Government Scholarship",
  "Kocaeli University",
  "Fully funded Master's degree and Turkish language program.",
  true,
)

// STEP 7: Publications with Auto-Striped Rows, Bold Years & Clickable DOIs
// Pattern from cv_laily.typ & cv_suhermantom.typ:
//   - Bold YOUR name with *Author A*
//   - #show regex("( |-)20\d{2}\b") auto-bolds every 20xx year
//   - Add #link("https://doi.org/YOUR_DOI")[doi: YOUR_DOI] at the end
= PUBLICATIONS

#[
  #show enum: striped_list
  #show list: striped_list
  #show regex("( |-)20\d{2}\b"): it => [#it.text.at(0)#strong[#it.text.slice(1)]]

  == PEER-REVIEWED JOURNAL ARTICLES

  === Under review
  1. Jo S, *Laily A*, Brown JL, Sullender K, Holsopple M, Elizaire P. Development of a Tuberculosis Prevention Intervention for Haitian Migrants Using Intervention Mapping and Community-Based Participatory Research. West. J. Nurs. Res. 2026. Under review.

  === Published (Sample Real DOI Entries — Replace With Yours)
  1. Aral MC, *Suhermanto M*, Hosoz M. Performance Evaluation of an Automotive Air Conditioning and Heat Pump System Using R1234yf and R134a. Science and Technology for the Built Environment. 2021;27(1):44-60. #link("https://scholar.google.com/citations?user=nMGxzLwAAAAJ&hl=en")[Google Scholar Record]
  2. Hosoz M, Kaplan K, Aral MC, *Suhermanto M*. Support Vector Regression Modeling of the Performance of an R1234yf Automotive Air Conditioning System. Energy Procedia. 2018;153:309-314. #link("https://scholar.google.com/citations?user=nMGxzLwAAAAJ&hl=en")[Google Scholar Record]
  3. *Laily A*, Schwab-Reese L, Davish M, Cahue E, LaRoche KJ, Rodriguez NM, Duncan R, Hubach RD, Kasting ML. Examining Artificial Intelligence Chatbots' Responses in Providing Human Papillomavirus Vaccine Information for Young Adults. JMIR Public Health Surveill. 2026; 12:e79720. #link("https://doi.org/10.2196/79720")[doi: 10.2196/79720]
  4. *Laily A*, Schwab-Reese L, Head KJ, Zimet GD, Kasting ML. Exploring Non-metropolitan/Metropolitan Disparities in Vaccination Confidence and Uptake among Adults in Indiana. Vaccine X. 2026; 30:100820. #link("https://doi.org/10.1016/j.jvacx.2026.100820")[doi: 10.1016/j.jvacx.2026.100820]
]

// STEP 8: Compact Multi-Column Skills, Reviewer, Training & Languages
== TECHNICAL SKILLS
#grid(
  columns: (auto, 1fr),
  column-gutter: 1em,
  row-gutter: 0.5em,
  [*Programming & Web:*], [Python, NumPy, SciPy, Brightway2, Typst, LaTeX, HTML/CSS/JS, GitHub Pages],
  [*Engineering & Design:*], [Engineering Equation Solver (EES), Manim, Matplotlib, Pillow (WebP)],
)

= SCIENTIFIC JOURNAL AD-HOC REVIEWER
#grid(
  columns: (1fr, 1fr),
  row-gutter: 0.5em,
  [- Preventive Medicine Reports], [- Patient Education and Counseling],
  [- Science & Technology for the Built Environment], [- Journal of Cleaner Production],
)

#block(breakable: false)[
  = TRAINING & CERTIFICATES
  #set par(justify: false)
  #columns(2, gutter: 1em)[
    #gray_cv_entry("2025", "Entry-Level Programming in Python", "College of Engineering, Purdue University", "", true)
    #gray_cv_entry("2023", "ArcGIS Spatial Modeling Series", "Esri Training", "", false)
    #colbreak()
    #gray_cv_entry("2022", "Life Cycle Assessment with Brightway2", "ETH Zurich / OpenLCA Workshop", "", true)
    #gray_cv_entry("2024", "Web Accessibility & Modern CSS", "Open Web Standards Curriculum", "", false)
  ]
]

= LANGUAGES
#grid(
  columns: (1fr, 1fr, 1fr, 1fr, 1fr),
  [- English], [- Bahasa Indonesia], [- Javanese], [- Turkish], [- Arabic],
)
