#set page(
  paper: "us-letter",
  margin: 1.25cm,
)

#set text(
  font: "Libertinus Serif",
  size: 10pt,
  hyphenate: false,
)

// Reduced list spacing and paragraph leading to make everything denser
#set list(
  spacing: 4pt,
)

#set par(
  leading: 4.5pt,
  justify: true,
)

#show heading.where(level: 1): it => block(width: 100%)[
  #v(2pt)
  #set align(left)
  #set text(font: "Libertinus Serif", size: 1.2em, weight: "bold")
  #upper(it.body)
  #v(-1em) #line(length: 100%, stroke: 1pt + black)
]

#show heading.where(level: 2): it => block(width: 100%)[
  #v(1.5pt)
  #set align(left)
  #set text(font: "Libertinus Serif", size: 11pt, weight: "bold", style: "normal")
  #it.body
]

#align(center)[
  #v(-15pt)
  #set text(font: "Libertinus Serif", size: 18pt, weight: "bold")
  Mukhamad Suhermanto
  #v(-16pt)
  #set text(weight: "medium", size: 10pt)
  #pad(x: 0em)[
    #link("mailto:msuherma@purdue.edu")[msuherma\@purdue.edu]
    #sym.space.en #sym.diamond.filled #sym.space.en
    213 Perrin Ave Apt. 6, Lafayette, IN
  ]
]

// Drastically reduced the "below" spacing to make all normal sections globally denser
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

// Unified layout helper function to guarantee alignment and tight spacing for gray/white sections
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

// Renders each numbered/bulleted list item as an alternating gray/white block (same look as gray_cv_entry)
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

= EDUCATION

#cv_entry(
  "2018 - Present",
  [Purdue University, West Lafayette, Indiana, USA #h(1fr) 3.09/4.00 | PhD],
  "School of Sustainability Engineering and Environmental Engineering
  Major: Environmental and Ecological Engineering",
  [],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2014 - 2016",
  [Kocaeli University, Izmit, Kocaeli, Turkiye #h(1fr) 3.49/4.00 | M.Eng],
  "School of Engineering
  Major: Automotive Engineering",
  [],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2008 - 2013",
  [State University of Malang, Malang, East Java, Indonesia #h(1fr) 3.73/4.00 | B.Ed],
  "School of Engineering Education
  Major: Automotive Engineering Education",
  [],
)

= PROFESSIONAL POSITIONS

#cv_entry(
  "2024 - 2025",
  "Purdue University - Asian American and Asian Resource and Cultural Center (AAARCC)",
  "Graduate Assistant",
  [
    - _Multimedia Team:_ 1) Creating the team initiative to learn, practice, and share ideas about multimedia creation and production, 2) Creating curriculum for the team and leading learning sessions to share ideas and knowledge with each other, 3) Creating workflow for AAARCC's multimedia contents for more efficient and effective work.
    - _Cascade-HTML:_ Managing and maintaining AAARCC website using HTML and Cascade system, in accordance with Purdue University website protocol.
    - _Workflow Optimization:_ Centralized AAARCC workflows into Microsoft Teams, integrated applications, and developed a Visitor Check-In System using VBA.
    - _Databases:_ Developed and maintained AAARCC-related organizational databases and nationwide cultural center databases.
  ],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2021 - 2024",
  "Purdue University - School of Mechanical Engineering",
  "Teaching Assistant and Lead Teaching Assistant, ME 200 Thermodynamics I",
  [
    - _Teaching Assistant:_ Conducted office hours and graded homework and examinations.
    - _Lead TA (since 2022):_ Led and managed 6-13 teaching assistants each semester, created Gradescope rubrics, managed Brightspace, coordinated examination proctoring, and organized grading processes.
  ],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2018 - 2026",
  "State University of Malang, Indonesia - School of Engineering Education, Mechanical Engineering (on leave)",
  "Lecturer",
  [
    - _Accreditation team:_ Contributed to the national accreditation of the Mechanical Engineering Education program by developing and implementing a comprehensive curriculum aligned with accreditation standards.
  ],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2016 - 2018",
  "PT IBLU Indonesia, Jakarta, Indonesia (Nation-wide Microsoft, Adobe, and Autodesk Certifications Distributor)",
  "Marketing Manager",
  [
    - _Lead International Meeting:_ Lead the company team to join international meeting in Japan, Singapore, and Vietnam.
    - _Create and lead marketing programs:_ Launching promotional programs for the certifications from Microsoft, Adobe, and Autodesk products
  ],
)
#v(0em) #line(length: 100%, stroke: 0.5pt + luma(220))
#cv_entry(
  "2017",
  "State Polytechnic of Jakarta, Indonesia",
  "Lecturer",
  [
    - _Teaching Thermodynamics I:_ preparing lecture notes, assignments, and exams for the course of Thermodynamics I to diploma students.
  ],
)
= ACHIEVEMENTS

#gray_cv_entry(
  "2022",
  "Best PhD Presenter",
  "International Symposium on Sustainable Systems and Technology (ISSST) 2022, Pittsburgh, Pennsylvania",
  "Recognized as the best PhD presenter at ISSST 2022, held June 21-23, 2022.",
  true,
)
#gray_cv_entry(
  "2022",
  "Presenter Travel Grant",
  "Association of Environmental Engineering and Science Professors (AEESP) 2022, Washington University in St. Louis, Missouri",
  "",
  false,
)
#gray_cv_entry(
  "2022",
  "Andrews Travel Grant",
  "Purdue University",
  "",
  true,
)
#gray_cv_entry(
  "2018-2021",
  "Fulbright Scholarship for PhD Program",
  "Purdue University",
  "Three-year PhD funding provided by the Fulbright Foundation.",
  false,
)
#gray_cv_entry(
  "2013-2016",
  "YTB Turkish Government Scholarship",
  "Kocaeli University",
  "Completed a one-year Turkish language program followed by a fully funded Master's degree in Automotive Engineering.",
  true,
)
#gray_cv_entry(
  "2008-2012",
  "PT ITC / Educational Testing Service Country Ambassador Scholarship",
  "State University of Malang",
  "One of seven recipients selected for a prestigious four-year undergraduate scholarship.",
  false,
)
#gray_cv_entry(
  "2012",
  "Silver Medal Student Achievement Award",
  "State University of Malang",
  "Annual award recognizing outstanding student achievement.",
  true,
)
#gray_cv_entry(
  "2011",
  "Gold Medal Student Achievement Award",
  "School of Engineering, State University of Malang",
  "Annual award recognizing exceptional academic and leadership achievement.",
  false,
)

= PUBLICATIONS

#[
  #show enum: striped_list
  #show list: striped_list

  == PEER-REVIEWED JOURNAL ARTICLES
  1. Aral MC, *Suhermanto M*, Hosoz M. Performance Evaluation of an Automotive Air Conditioning and Heat Pump System Using R1234yf and R134a. Science and Technology for the Built Environment. 2021;27(1):44-60.
  2. Hosoz M, Kaplan K, Aral MC, *Suhermanto M*. Support Vector Regression Modeling of the Performance of an R1234yf Automotive Air Conditioning System. Energy Procedia. 2018;153:309-314.
  3. Aral MC, Hosoz M, *Suhermanto M*. Empirical Correlations for the Performance of an Automotive Air Conditioning System Using R1234yf and R134a. Journal of Thermal Science and Technology. 2017;37(1):127-137.
  4. *Suhermanto M*, Hosoz M, Aral MC. Effect of Ambient Temperature on the Performance Characteristics of Automotive Air Conditioning Systems Using R1234yf and R134a: Energy and Exergy-Based Approaches. AIP Conference Proceedings. 2016;1778(1):030004.
]

= SKILLS

#gray_cv_entry(
  "",
  "Management Skills",
  "",
  "Led multiple student organizations including K-12 Student Government and Engineering Student Government.",
  true,
)
#gray_cv_entry(
  "",
  "Strong Learning Motivation",
  "",
  "Demonstrated academic excellence despite financial challenges, earning multiple prestigious scholarships.",
  false,
)
#gray_cv_entry(
  "",
  "Rapid Learning Capability",
  "",
  "Developed proficiency in multiple foreign languages and programming technologies through self-directed learning.",
  true,
)
#gray_cv_entry(
  "",
  "Communication Skills",
  "",
  "Able to work effectively across academic, engineering, and community-service environments.",
  false,
)
#gray_cv_entry(
  "",
  "Community Engagement",
  "",
  "Actively involved in volunteering and community activities, including providing free haircuts for students in the Purdue area.",
  true,
)

== TECHNICAL SKILLS
#grid(
  columns: (auto, 1fr),
  column-gutter: 1em,
  row-gutter: 0.5em,
  [*Programming:*], [Python, Engineering Equation Solver (EES), VBA, HTML, LaTeX, Typst],
  [*Design:*], [Canva, Basic Photoshop, Prompt-Based Design],
  [*Management:*], [Microsoft Teams, Planner],
)

= DEVELOPING COURSES

#gray_cv_entry(
  "",
  "Thermodynamics I",
  "",
  "Developed teaching materials, homework, quizzes, and exams.",
  true,
)
#gray_cv_entry(
  "",
  "Thermodynamics I: Python-aided Thermodynamics I",
  "",
  "Developed teaching materials (Jupyter notebooks, Markdown, and PDF), homework, quizzes, and exams.",
  false,
)
#gray_cv_entry(
  "",
  "Life Cycle Assessment (LCA) for Undergraduate Degree",
  "",
  "Developed teaching materials (Jupyter notebooks, Markdown, and PDF), homework, quizzes, and exams.",
  true,
)
#gray_cv_entry(
  "",
  "Life Cycle Assessment (LCA) using Python for Graduate Degree",
  "",
  "Developed teaching materials (Jupyter notebooks, Markdown, and PDF), homework, quizzes, and exams.",
  false,
)
#gray_cv_entry(
  "",
  "English for Engineers and Scientists",
  "",
  "Developed teaching materials (Jupyter notebooks, Markdown, and PDF), homework, quizzes, and exams.",
  true,
)
#gray_cv_entry(
  "",
  "Python and Data Science for Mechanical Engineering Students",
  "",
  "Developed teaching materials (Jupyter notebooks, Markdown, and PDF), homework, quizzes, and exams.",
  false,
)

= INTERESTS

#gray_cv_entry(
  "2018-Present",
  "Education: Ilmu Academia",
  "Online Learning",
  "Developing an online platform and YouTube channel dedicated to multidisciplinary learning.",
  true,
)
#gray_cv_entry(
  "2000-2013",
  "Education: Volunteer Tutor for K-12 Students",
  "Tutoring",
  "Provided free tutoring services for K-12 students in East Java, Indonesia.",
  false,
)

= HOBBIES

#gray_cv_entry(
  "",
  "Learning New Technologies",
  "",
  "Explore  emerging technologies to improve engineering, education, and programming capabilities.",
  true,
)
#gray_cv_entry(
  "",
  "Photography",
  "",
  "Enjoy capturing the world through the lens, preserving moments and stories.",
  false,
)
#gray_cv_entry(
  "",
  "Reading",
  "",
  "Enjoy reading books on history, education, biography, psychology, technology, and personal development.",
  true,
)

= LANGUAGES

#grid(
  columns: (1fr, 1fr, 1fr, 1fr, 1fr),
  [- English], [- Bahasa Indonesia], [- Javanese], [- Turkish], [- Arabic],
)
