/**
 * SLIDES DATA — "Making Photographs That Speak"
 * ----------------------------------------------------------------------------
 * All 15 sample images live locally in /assets/samples/ with full provenance
 * and clickable source citations. Swap any image or caption right here.
 */
window.SLIDES_DATA = [
  // =========================================================================
  // SLIDE 01 — TITLE SLIDE
  // =========================================================================
  {
    id: "01",
    number: "01",
    theme: "charcoal",
    layout: "title",
    eyebrow: "30-Min Photography Club Workshop",
    title: "Making Photographs<br>That <em>Speak</em>",
    subtitle: "Crafting Unique, Distinctive & Powerful Visual Narratives",
    meta: ["Narrative Photography", "Session 2 Theoretical Prep", "14 Frames • 30 Minutes"],
    notes: [
      "Welcome everyone. Before we build our photography websites next, we need to ask a deeper question: what makes a photograph worth pausing for?",
      "In 30 minutes we will move from technical sharpness to visual storytelling — looking at contemporary Fujifilm storytellers and five legendary masters."
    ]
  },

  // =========================================================================
  // SLIDE 02 — HOOK SLIDE
  // =========================================================================
  {
    id: "02",
    number: "02",
    theme: "charcoal",
    layout: "hook",
    eyebrow: "The Opening Question",
    title: "The 1-Second Scroll Test",
    subtitle: "Both are sharp. Both are exposed well. Why does only one hold your gaze?",
    left: {
      badge: "Snapshot",
      isNarrative: false,
      fit: "contain",
      src: "/assets/samples/hook-snapshot.jpg",
      rec: "Well-exposed literal tourist snapshot.",
      caption: "Records what stood in front of the lens",
      attribution: "Photo © Mukhamad Suhermanto",
      sourceLabel: "suhermantom.github.io",
      sourceUrl: "https://suhermantom.github.io"
    },
    right: {
      badge: "Narrative Frame",
      isNarrative: true,
      fit: "contain",
      src: "/assets/samples/hook-narrative.jpg",
      rec: "Atmospheric frame with directional light and human gaze.",
      caption: "Invites the viewer inside a fleeting moment",
      attribution: "Photo © Mukhamad Suhermanto",
      sourceLabel: "suhermantom.github.io",
      sourceUrl: "https://suhermantom.github.io"
    },
    notes: [
      "Give the room 5 seconds of silence to look at both frames.",
      "Ask: 'Which one stops your thumb on a feed — and why?' Both were shot on the same Fujifilm camera — the difference is light, gaze, and narrative restraint."
    ]
  },

  // =========================================================================
  // SLIDE 03 — PARADIGM SHIFT
  // =========================================================================
  {
    id: "03",
    number: "03",
    theme: "paper",
    layout: "paradigm",
    eyebrow: "Paradigm Shift",
    title: "Documenting vs. Narrating",
    subtitle: "A speaking photograph is never a single isolated instant — it is a hinge in time.",
    contrast: [
      {
        heading: "Documenting",
        text: "Answers what a place or subject looked like. Complete, literal, closed.",
        highlight: false
      },
      {
        heading: "Narrating",
        text: "Implies motion beyond the edges of the frame. Suggestive, emotional, open.",
        highlight: true
      }
    ],
    diagram: [
      {
        step: "Off-Frame Past",
        title: "Implied Before",
        text: "Footsteps, weather, anticipation — how did we arrive here?"
      },
      {
        step: "The Shutter Click",
        title: "Frozen Frame",
        text: "The decisive tension where light, gesture, and space collide.",
        center: true
      },
      {
        step: "Viewer's Mind",
        title: "Implied After",
        text: "Unresolved energy that invites the viewer to finish the story."
      }
    ],
    notes: [
      "Documentary proof closes a question; narrative photography opens one.",
      "Point to the center box: your job isn't to explain everything — it's to freeze the hinge between 'before' and 'after'."
    ]
  },

  // =========================================================================
  // SLIDE 04 — CORE THEORY
  // =========================================================================
  {
    id: "04",
    number: "04",
    theme: "paper",
    layout: "theory",
    eyebrow: "Core Theory • Roland Barthes, Camera Lucida (1980)",
    title: "Studium vs. Punctum",
    subtitle: "Why technically flawless photographs often feel curiously quiet.",
    left: {
      word: "Studium",
      definition: "Polite cultural interest and visible craft — the part we admire with our intellect.",
      bullets: [
        "Clean rule-of-thirds & sharp focus",
        "Accurate color & balanced exposure",
        "Makes us nod: 'That is a good photo.'"
      ]
    },
    right: {
      word: "Punctum",
      definition: "The unscripted detail that rises out of the scene and pierces the viewer.",
      bullets: [
        "A hesitant hand, a slant of light, a lone glance",
        "Felt viscerally before it can be explained",
        "Makes us stay: 'I cannot stop looking at this.'"
      ]
    },
    quote: "“A photograph's punctum is that accident which pricks me — but also bruises me, is poignant to me.”",
    quoteAuthor: "— Roland Barthes",
    notes: [
      "Studium is the price of entry; punctum is what earns memory.",
      "Reassure beginners: you do not need expensive glass to catch a punctum — you need patience and attention."
    ]
  },

  // =========================================================================
  // SLIDE 05 — FRAMEWORK
  // =========================================================================
  {
    id: "05",
    number: "05",
    theme: "paper",
    layout: "pillars",
    eyebrow: "Practical Framework",
    title: "The 4 Pillars of a Speaking Photograph",
    subtitle: "Four quiet decisions that turn an observation into a voice.",
    pillars: [
      {
        num: "01",
        title: "Emotional Thesis",
        desc: "Name the feeling before raising the camera — solitude, warmth, haste, or quiet awe."
      },
      {
        num: "02",
        title: "Visual Friction",
        desc: "Pair opposites: harsh shadow against soft skin, stillness inside a moving crowd."
      },
      {
        num: "03",
        title: "Atmosphere as Voice",
        desc: "Let light quality, weather, and a disciplined palette speak louder than gear."
      },
      {
        num: "04",
        title: "Restraint & Mystery",
        desc: "Subtract distractions. What you leave outside the frame gives the subject room to breathe."
      }
    ],
    notes: [
      "Walk through these four quickly (30 seconds each). Remind the room that pillar 4 — Restraint — is usually what separates intermediate work from gallery work."
    ]
  },

  // =========================================================================
  // SLIDE 06 — SECTION DIVIDER I
  // =========================================================================
  {
    id: "06",
    number: "06",
    theme: "charcoal",
    layout: "divider",
    eyebrow: "Part I • Contemporary Voice",
    title: "Signature Voice:<br>Two Paths to Nostalgia &amp; Mood",
    subtitle: "Two acclaimed Fujifilm creators achieving unforgettable atmosphere through opposite philosophies.",
    notes: [
      "Transition: 'How does this look today? Let's study two contemporary photographers whose work we also admire for their portfolio websites.'"
    ]
  },

  // =========================================================================
  // SLIDE 07 — CASE STUDY 1: PREET UDAY
  // =========================================================================
  {
    id: "07",
    number: "07",
    theme: "charcoal",
    layout: "casestudy",
    eyebrow: "Case Study 01 • Intentional Colorist",
    title: "Preet Uday",
    handle: "@visualsbypreet • visualsbypreet.com",
    callouts: [
      {
        heading: "Dubai-Based Fujifilm Creator",
        detail: "Minimalist street & architectural studies rooted in desert light."
      },
      {
        heading: "Intentional RAW Color Grading",
        detail: "Sculpts highlights, split-tones, and tonal separation in post."
      },
      {
        heading: "Sun-Drenched Stillness",
        detail: "A cohesive amber-teal palette makes every frame unmistakable."
      }
    ],
    takeaway: "Color grading becomes authorship when it serves one consistent emotional world.",
    photos: [
      {
        fit: "contain",
        src: "/assets/samples/preet-1.jpg",
        rec: "Sun-drenched architectural geometry & shadow.",
        caption: "Stillness & Architectural Light",
        attribution: "© Preet Uday (@visualsbypreet)",
        sourceLabel: "visualsbypreet.com/gallery2",
        sourceUrl: "https://www.visualsbypreet.com/gallery2"
      },
      {
        fit: "contain",
        src: "/assets/samples/preet-2.jpg",
        rec: "Cohesive amber-teal Dubai street frame.",
        caption: "Cohesive Tonal Palette",
        attribution: "© Preet Uday (@visualsbypreet)",
        sourceLabel: "visualsbypreet.com/gallery1",
        sourceUrl: "https://www.visualsbypreet.com/gallery1"
      }
    ],
    notes: [
      "Highlight how Preet's work is recognizable in half a second without seeing his watermark. His RAW workflow isn't about heavy filters — it's disciplined tonal restraint."
    ]
  },

  // =========================================================================
  // SLIDE 08 — CASE STUDY 2: OSAN BILGI
  // =========================================================================
  {
    id: "08",
    number: "08",
    theme: "charcoal",
    layout: "casestudy",
    eyebrow: "Case Study 02 • SOOC Storyteller",
    title: "Osan Bilgi",
    handle: "@osanbilgi • osan-bilgi.com/fujifilm-recipes",
    callouts: [
      {
        heading: "Switzerland-Based Storyteller",
        detail: "Everyday travel, quiet lakesides, and warm analog nostalgia."
      },
      {
        heading: "In-Camera SOOC Recipes",
        detail: "Classic Cuban Neg & Summer Chrome dial in mood before pressing the shutter."
      },
      {
        heading: "Presence Over Post-Processing",
        detail: "Less time at sliders means more energy observing real moments."
      }
    ],
    takeaway: "Committing to a look in-camera frees your eye to chase timing and human warmth.",
    photos: [
      {
        fit: "contain",
        src: "/assets/samples/osan-1.jpg",
        rec: "Swiss lakeside shot SOOC with Classic Cuban Negative.",
        caption: "Classic Cuban Neg • SOOC",
        attribution: "© Osan Bilgi (@osanbilgi)",
        sourceLabel: "osan-bilgi.com/classic-cuban-negative",
        sourceUrl: "https://www.osan-bilgi.com/classic-cuban-negative"
      },
      {
        fit: "contain",
        src: "/assets/samples/osan-2.jpg",
        rec: "Sunlit vintage street frame shot SOOC with Summer Chrome.",
        caption: "Summer Chrome • SOOC",
        attribution: "© Osan Bilgi (@osanbilgi)",
        sourceLabel: "osan-bilgi.com/summer-chrome",
        sourceUrl: "https://www.osan-bilgi.com/summer-chrome"
      }
    ],
    notes: [
      "Explain SOOC ('Straight Out Of Camera') briefly for newcomers. Osan treats a Fujifilm recipe like loading a roll of film — once chosen, you shoot for that stock."
    ]
  },

  // =========================================================================
  // SLIDE 09 — SIDE-BY-SIDE COMPARISON
  // =========================================================================
  {
    id: "09",
    number: "09",
    theme: "paper",
    layout: "comparison",
    eyebrow: "Two Philosophies, One Goal",
    title: "RAW Colorist vs. SOOC Presence",
    subtitle: "Neither path is superior — choose the workflow that keeps you shooting with intention.",
    colA: { name: "Preet Uday", sub: "RAW Colorist (@visualsbypreet)" },
    colB: { name: "Osan Bilgi", sub: "SOOC Presence (@osanbilgi)" },
    rows: [
      {
        label: "Workflow",
        a: "Shoot RAW with flat headroom; sculpt tone and palette carefully in Lightroom.",
        b: "Commit to an in-camera film recipe (Classic Cuban Neg / Summer Chrome) before shooting."
      },
      {
        label: "Strength",
        a: "Surgical control over highlight roll-off, contrast, and unified gallery color.",
        b: "Zero editing backlog; immediate visual feedback in the viewfinder."
      },
      {
        label: "Creative Constraint",
        a: "Discipline to stay within one signature palette instead of chasing trends.",
        b: "Reading light to match your chosen recipe — just like shooting 35mm film."
      },
      {
        label: "Club Lesson",
        a: "Build a deliberate 3-color look you return to across a full series.",
        b: "Lock one look for a whole week so your attention shifts entirely to story."
      }
    ],
    notes: [
      "Ask the club: 'Who prefers crafting in Lightroom, and who prefers getting it right in-camera?' Both produce distinctive work when guided by consistency."
    ]
  },

  // =========================================================================
  // SLIDE 10 — SECTION DIVIDER II
  // =========================================================================
  {
    id: "10",
    number: "10",
    theme: "charcoal",
    layout: "divider",
    eyebrow: "Part II • Visual Grammar",
    title: "5 Narrative Mechanics<br>Beyond Color",
    subtitle: "Color sets the mood, but geometry, timing, obstruction, and mystery write the story.",
    notes: [
      "Even if you strip all color away, great photographs still speak. Let's look at five masters — one signature mechanic each."
    ]
  },

  // =========================================================================
  // SLIDE 11a — MASTERS GALLERY (FAN HO + SAUL LEITER)
  // =========================================================================
  {
    id: "11a",
    number: "11a",
    theme: "charcoal",
    layout: "masters-duo",
    eyebrow: "Masters Gallery • Mechanics 1 & 2",
    title: "Light, Solitude & Obstruction",
    subtitle: "Using shadow as architecture and foreground layers as emotional veil.",
    masters: [
      {
        name: "Fan Ho",
        mechanic: "01 • Light & Solitude",
        note: "Dramatic chiaroscuro isolates a lone figure, turning an ordinary wall into theater.",
        fit: "contain",
        src: "/assets/samples/master-fan-ho.jpg",
        rec: "Fan Ho, Approaching Shadow (1954).",
        attribution: "Fan Ho, Approaching Shadow (1954) • © Fan Ho Trust Estate",
        sourceLabel: "fanho-forgetmenot.com",
        sourceUrl: "https://fanho-forgetmenot.com/hong-kong-yesterday-1"
      },
      {
        name: "Saul Leiter",
        mechanic: "02 • Obstruction & Mystery",
        note: "Foreground boards obscure most of the scene so curiosity completes what lies beyond.",
        fit: "contain",
        src: "/assets/samples/master-saul-leiter.jpg",
        rec: "Saul Leiter, Through Boards (1957).",
        attribution: "Saul Leiter, Through Boards (1957) • © Saul Leiter Foundation",
        sourceLabel: "saulleiterfoundation.org",
        sourceUrl: "https://www.saulleiterfoundation.org/color"
      }
    ],
    notes: [
      "Fan Ho posed his cousin against a sunlit wall and sculpted the diagonal shadow in the darkroom to symbolize passing time.",
      "Saul Leiter broke the 'unobstructed view' rule — framing through wooden boards, mist, and windows creates painterly intimacy."
    ]
  },

  // =========================================================================
  // SLIDE 11b — MASTERS GALLERY (ALEX WEBB + MATT STUART)
  // =========================================================================
  {
    id: "11b",
    number: "11b",
    theme: "charcoal",
    layout: "masters-duo",
    eyebrow: "Masters Gallery • Mechanics 3 & 4",
    title: "Polyphony & Visual Wit",
    subtitle: "Stacking simultaneous stories in depth, or colliding two ordinary moments into irony.",
    masters: [
      {
        name: "Alex Webb",
        mechanic: "03 • Multi-Layered Polyphony",
        note: "Foreground figures, yellow field, and descending helicopter weave three planes into one chorus.",
        fit: "contain",
        src: "/assets/samples/master-alex-webb.jpg",
        rec: "Alex Webb, Magnum Photos.",
        attribution: "Alex Webb • © Alex Webb / Magnum Photos",
        sourceLabel: "magnumphotos.com/photographer/alex-webb",
        sourceUrl: "https://www.magnumphotos.com/photographer/alex-webb/"
      },
      {
        name: "Matt Stuart",
        mechanic: "04 • Visual Wit & Juxtaposition",
        note: "Mirrored hand gestures across a crowded London pavement collide for a split second of humor.",
        fit: "contain",
        src: "/assets/samples/master-matt-stuart.jpg",
        rec: "Matt Stuart, Oxford Street, London.",
        attribution: "Matt Stuart, Oxford Street (All That Life Can Afford) • © Matt Stuart",
        sourceLabel: "mattstuart.com",
        sourceUrl: "https://www.mattstuart.com/all-that-life-can-afford/"
      }
    ],
    notes: [
      "Alex Webb calls street photography '99.9% failure' — layering 3 planes requires staying in one vibrant spot and shifting inches left or right.",
      "Matt Stuart's Oxford Street frame proves narrative doesn't have to be solemn; split-second wit makes a frame unforgettable."
    ]
  },

  // =========================================================================
  // SLIDE 11c — MASTERS GALLERY (TODD HIDO)
  // =========================================================================
  {
    id: "11c",
    number: "11c",
    theme: "charcoal",
    layout: "masters-solo",
    eyebrow: "Masters Gallery • Mechanic 5",
    title: "The Unseen Character",
    subtitle: "You don't need a person in the frame to tell a deeply human story.",
    master: {
      name: "Todd Hido",
      mechanic: "05 • The Unseen Character",
      description: "A single lit suburban window at dusk suggests an entire private life inside — without ever showing a face.",
      lesson: "Architecture, glowing light, and empty rooms carry psychological presence.",
      quote: "“I photograph the places where stories happen — and let the viewer invent who lives there.”",
      fit: "contain",
      src: "/assets/samples/master-todd-hido.jpg",
      rec: "Todd Hido, Untitled #2154-A (House Hunting, 1996–1998).",
      attribution: "Todd Hido, Untitled #2154-A, from House Hunting (1996–1998) • SFMOMA Collection",
      sourceLabel: "sfmoma.org/artwork/98.199.19",
      sourceUrl: "https://www.sfmoma.org/artwork/98.199.19/"
    },
    notes: [
      "Perfect bridge for shy street photographers: you can craft powerful human narratives through traces, lit windows, empty chairs, and quiet interiors."
    ]
  },

  // =========================================================================
  // SLIDE 12 — MICRO-SEQUENCING
  // =========================================================================
  {
    id: "12",
    number: "12",
    theme: "paper",
    layout: "storyboard",
    eyebrow: "Micro-Sequencing • From Single Image to Essay",
    title: "The 3-Frame Story Arc",
    subtitle: "When one image isn't enough — sequence three frames like a short film for your portfolio.",
    frames: [
      {
        num: "01",
        title: "Establishing",
        role: "Wide • Context & Atmosphere",
        desc: "Sets the stage: open field, windmill, golden light, and sense of place.",
        fit: "contain",
        src: "/assets/samples/arc-1-wide.jpg",
        rec: "Wide establishing frame.",
        attribution: "Frame 1 • © Mukhamad Suhermanto",
        sourceLabel: "suhermantom.github.io",
        sourceUrl: "https://suhermantom.github.io"
      },
      {
        num: "02",
        title: "Human Tension",
        role: "Medium • Gesture & Emotion",
        desc: "Steps closer into stillness — eyes closed, sunlight across the subject.",
        fit: "contain",
        src: "/assets/samples/arc-2-medium.jpg",
        rec: "Medium emotional portrait.",
        attribution: "Frame 2 • © Mukhamad Suhermanto",
        sourceLabel: "suhermantom.github.io",
        sourceUrl: "https://suhermantom.github.io"
      },
      {
        num: "03",
        title: "The Punctum",
        role: "Detail • Tactile Resonance",
        desc: "One intimate close-up on the wicker basket and sunlit petals that lingers.",
        fit: "contain",
        src: "/assets/samples/arc-3-detail.jpg",
        rec: "Intimate detail close-up.",
        attribution: "Frame 3 • © Mukhamad Suhermanto",
        sourceLabel: "suhermantom.github.io",
        sourceUrl: "https://suhermantom.github.io"
      }
    ],
    notes: [
      "All three frames come from one single outing — notice how pairing Wide -> Medium -> Detail turns casual spring photos into a coherent visual essay for Session 2's Story Feed."
    ]
  },

  // =========================================================================
  // SLIDE 13 — LIVE CLUB EXERCISE (PRESS 'R' TO REVEAL PROMPTS)
  // =========================================================================
  {
    id: "13",
    number: "13",
    theme: "charcoal",
    layout: "exercise",
    eyebrow: "Live Club Exercise • 5 Minutes",
    title: "Read the Frame",
    src: "/assets/samples/exercise-1.jpg",
    rec: "Misty coastal overlook with lone silhouetted figure.",
    attribution: "Photo © Mukhamad Suhermanto",
    sourceLabel: "suhermantom.github.io",
    sourceUrl: "https://suhermantom.github.io",
    prompts: [
      { num: "Prompt 01", question: "What happened 5 seconds before?" },
      { num: "Prompt 02", question: "Where is the punctum?" },
      { num: "Prompt 03", question: "What was deliberately left out?" }
    ],
    notes: [
      "Let the foggy coastal silhouette sit silently on screen for 10 seconds with zero text revealed.",
      "Press 'R' (or click 'Reveal Prompt') one prompt at a time to guide discussion around the room."
    ]
  },

  // =========================================================================
  // SLIDE 14 — CLOSING & 1-WEEK CLUB CHALLENGE
  // =========================================================================
  {
    id: "14",
    number: "14",
    theme: "charcoal",
    layout: "closing",
    eyebrow: "1-Week Club Challenge",
    lines: [
      { text: "One Emotion.", accent: false },
      { text: "One Focal Length.", accent: false },
      { text: "One Palette.", accent: false },
      { text: "Three Frames.", accent: true }
    ],
    footerLeft: "Bring your 3-frame story to Session 2 — we will optimize & publish it live on your own photography portfolio.",
    footerRight: "Questions & Discussion",
    notes: [
      "Deliver the four lines slowly. Constraints breed voice.",
      "Remind everyone to bring their 3-frame story (plus 3–7 extra favorite frames) to Session 2 so we can publish their live portfolio website."
    ]
  }
];
