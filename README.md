# Time Stops at Light Speed

**A one-page science website for a physics competition — "Why does light stop at the speed of light?"**

Made by **Atharva Phadnis**.

---

## What is this?

A simple-English explanation of the strangest fact in physics: light never stops moving (it always travels at exactly **299,792,458 m/s**), but if *you* could ever travel at that same speed, **time itself would stop for you**.

The whole page is based on a real, published physics paper:

> F. Haghmoradi-Kermanshahi, *A Simple Explanation of Why Time Stops at the Speed of Light*,
> **Hadronic Journal 47, 473–477 (2024)**. DOI 10.29083/HJ.47.04.2024/SC473

It retells the paper's ideas the way I understood them: the definition of time as counted motion, the story of the man who walked around the Earth chasing the sun (Helsinki → Tallinn → Bucharest → Cape Town), the "universe is a bus" analogy, and Einstein's time-dilation formula — plus an interactive photon race and a short quiz.

## How to run it

No installs, no build tools, nothing. Just:

1. Unzip the file.
2. Double-click **`index.html`** — it opens in any browser.

Everything works fully offline. The only exception is the embedded YouTube video in section 7, which naturally needs internet.

## What's inside

```
why-does-light-stop/
│
├── index.html      → the whole page: text, sections, structure (1 file, as required)
├── style.css       → all styling: light theme, layout, animations, responsive rules
│
├── js/             → exactly three javascript files, as required
│   ├── main.js     → mobile menu, scroll-reveal animations, floating photons, back-to-top
│   ├── mindmap.js  → builds the interactive mind map (click branches to fold/unfold)
│   └── lab.js      → the photon-race speed lab (drag slider, launch, watch) + the quiz
│
├── img/            → hand-drawn style SVG images, all animated
│   ├── photon.svg        → the mascot photon
│   ├── stoplight.svg     → the universe's speed-limit sign
│   ├── clock.svg         → a clock stuck at noon
│   ├── earth-chase.svg   → the man chasing the sun around the Earth
│   └── bus.svg           → the universe-bus analogy
│
└── README.md       → this file
```

Pure HTML + CSS + JavaScript. No frameworks, no libraries, no build step — everything is written by hand so it can be read and understood line by line.

## Page sections

| # | Section | What it explains |
|---|---------|------------------|
| 1 | The big question | Light never stops; c is the hard limit; speed steals time |
| 2 | What is time? | Time = relative motion between two objects (paper's key idea) |
| 3 | The sun chase | The man who "stopped time" and then found his hair turning white |
| 4 | The universe is a bus | Travel at c → relative velocity zero → no passage of time |
| 5 | One small formula | Δt = Δt′·√(1 − v²/c²), explained with an interactive race |
| 6 | Mind map | The whole idea as a clickable map |
| 7 | Video | The YouTube Short that started it all |
| 8 | Quiz | 5 questions to check you understood |

## Credits and sources

- **Author of the website:** Atharva Phadnis
- **Main source:** the Hadronic Journal paper cited above (this is the PDF attached with the submission)
- **Video:** ["Time Stops at Light Speed"](https://www.youtube.com/shorts/c9Xebfdv7tQ) — YouTube Short
- **Formula reference:** Halliday, Resnick & Walker, *Fundamentals of Physics*, 10th ed., Vol. 2, p. 1122

*Design note: the light, clean look (soft grey background, white cards, quiet borders) is inspired by pocketbase.io.*
