# Rosario Campos — Portfolio

Plain HTML/CSS/JS, hosted on GitHub Pages. No build step.

Live: https://rosariocamposcampos.github.io/rosariocamposcampos/

## Files

| File | What it is |
|---|---|
| `index.html` | Home: intro, featured projects, skills, experience, contact |
| `projects.html` | All projects, with filters |
| `about.html` | Bio, education, roles I'm looking for, contact |
| `project-*.html` | One full write-up per project |
| `project-template.html` | Copy this to add a new project |
| `style.css` / `main.js` | Shared by every page |
| `resume.pdf` | Linked from the nav, home, and about pages (keep the name lowercase) |
| `images/` | All photos and screenshots |

## Adding images (the easy way)

Every image spot on the site has a **name**. Save your image into `images/` with that name and it shows up by itself. You don't need to edit any HTML.

- The extension doesn't matter: `.jpg`, `.png`, `.jpeg`, or `.webp` all work.
- Use lowercase names, exactly as listed below.
- **Open a page on your computer** (double-click the .html file) to see every empty slot labeled with the filename it wants.
- **On the live site, empty slots are hidden**, so visitors never see a blank box. To see the labels on the live site, add `?edit` to the end of the URL.
- Click any image on a project page to see it full screen.
- Resize big photos to about 1600 px wide so the site stays fast.

Tip: Altium screenshots work great. Try the 3D view (press `3`), the full layout, a close-up of tricky routing, and each schematic page.

## Image names, by page

### project-nyudronefc.html
| File name | What to put there | Added? |
|---|---|---|
| `nyudronefc-3d` | Fig 1 — 3D render of NYUDroneFC R1 in Altium Designer. | ✅ |
| `nyudronefc-power-tree` | Fig 2 — Power tree, drawn from the power schematic: 24 V input → protection → LMR51450 buck → TPS2113 mux → LM3940 LDO, with INA226 monitoring on the motor bus. | ✅ |
| `nyudronefc-schematic-power` | Fig 3 — Power schematic: reverse-polarity protection, LMR51450 buck, TPS2113 mux, LM3940 LDO, and INA226 monitor. | ✅ |
| `nyudronefc-schematic-mcu` | Fig 4 — MCU schematic: STM32F405RGT7, SWD, crystal, reset/BOOT, I²C pull-ups, and decoupling. | ✅ |
| `nyudronefc-layout` | Fig 5 — Top-layer PCB layout with ground pour and via stitching. | ✅ |
| `nyudronefc-usb-diffpair` | Fig 6 — USB-C (J1) differential pair with ESD protection (U2), and SWD routing to P1. | ✅ |
| `nyudronefc-thumb` | Card thumbnail (projects page + home page) | ✅ |

### project-rogue-gse.html
| File name | What to put there | Added? |
|---|---|---|
| `rogue-gse-overview` | Fig 1 — GSE hardware on the bench. |  |
| `rogue-gse-driver-schematic` | Fig 2 — Transistor driver circuit schematic. |  |
| `rogue-gse-wiring` | Fig 3 — Actuator and relay wiring. |  |
| `rogue-gse-dataflow` | Fig 4 — Data path: pressure sensor → Arduino → XBee → ground station. |  |
| `rogue-gse-bench-1` | Fig 5 — Bench test setup. |  |
| `rogue-gse-bench-2` | Fig 6 — Live pressure telemetry at the ground station. |  |
| `rogue-gse-thumb` | Card thumbnail (projects page + home page) |  |

### project-stm32-dev-board.html
| File name | What to put there | Added? |
|---|---|---|
| `stm32-dev-board-3d` | Fig 1 — 3D render of NYUno R1 (top side): STM32, Uno-format headers, USB-C, SWD, XT30 input, reset and BOOT buttons. | ✅ |
| `stm32-dev-board-schematic-power` | Fig 2 — Power schematic: XT30 input and TVS protection, LMR51450 buck, TPS2113 power multiplexer, LM3940 LDO. | ✅ |
| `stm32-dev-board-schematic-usb` | Fig 3 — USB-C schematic: CC configuration, data-line and VBUS ESD protection, ferrite filtering, LM3526 power switch. | ✅ |
| `stm32-dev-board-schematic` | Fig 4 — MCU schematic: STM32, SWD, crystal, reset/BOOT, status LED, I²C pull-ups, decoupling, and header mapping. | ✅ |
| `stm32-dev-board-layout` | Fig 5 — Top-layer layout with routing, ground pour, and via stitching. | ✅ |
| `stm32-dev-board-3d-bottom` | Fig 6 — Bottom side: LMR51450 buck, inductor, TPS2113, and LM3940 LDO. | ✅ |
| `stm32-dev-board-thumb` | Card thumbnail (projects page + home page) | ✅ |

### project-closet.html
| File name | What to put there | Added? |
|---|---|---|
| `closet-catalog` | Fig 1 — Clothing catalog view. |  |
| `closet-generator` | Fig 2 — Outfit generator. |  |
| `closet-mobile` | Fig 3 — Mobile view. |  |
| `closet-thumb` | Card thumbnail (projects page + home page) |  |

### project-razi-vest.html
| File name | What to put there | Added? |
|---|---|---|
| `razi-vest-photo` | Fig 1 — RAZI vest prototype. |  |
| `razi-vest-block` | Fig 2 — Block diagram: heart-rate sensor → Arduino → motor and display. |  |
| `razi-vest-circuit` | Fig 3 — Circuit. |  |
| `razi-vest-display` | Fig 4 — On-screen alert. |  |
| `razi-vest-thumb` | Card thumbnail (projects page + home page) |  |

### project-loom.html
| File name | What to put there | Added? |
|---|---|---|
| `loom-home` | Fig 1 — Loom main view. |  |
| `loom-calendar` | Fig 2 — Calendar view. |  |
| `loom-project` | Fig 3 — Project view. |  |
| `loom-thumb` | Card thumbnail (projects page + home page) |  |

### project-portfolio-website.html
| File name | What to put there | Added? |
|---|---|---|
| `portfolio-home` | Fig 1 — Home page. |  |
| `wireframe` | Fig 2 — Early wireframe. |  |
| `portfolio-website-thumb` | Card thumbnail (projects page + home page) |  |

## Adding links (GitHub repo, live demo, video)

At the bottom of each project page there's a "Related links" box. Any link still set to `href="#"` is **hidden automatically**. Replace `#` with the real URL and it appears.

## Adding a new project

1. Copy `project-template.html` and rename it (e.g. `project-gesture-lock.html`).
2. Replace every `FILL_ME`.
3. In `projects.html`, copy one `<a class="card">…</a>` block, edit it, and set its `href` to the new file. The `data-cats` attribute controls the filters (`hardware pcb embedded software`).
4. Optionally, add it to the home page's featured section.

## Updating the live site

On GitHub: open the repo → **Add file → Upload files** → drag in the changed files (and the `images` folder) → **Commit changes**. The site updates in about a minute.
