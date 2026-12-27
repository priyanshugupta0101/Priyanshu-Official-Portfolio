<div align="center">

<img src="./src/assets/images/readme_hero_banner_1798384234499.jpg" alt="Priyanshu Gupta — 3D Interactive Portfolio Banner" width="100%" />

# PRIYANSHU GUPTA — 3D Interactive Portfolio

**A high-contrast, dark-obsidian & crimson 3D interactive portfolio built with React, TypeScript, Three.js, GSAP, and Lenis — showcasing web platforms, AR/QR hospitality workflows, ESP32 hardware builds, and the IIT Bombay Atomic Hackathon Top 10 smart-grid project.**

[![React](https://img.shields.io/badge/React-19-DC143C?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-0A0A0A?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-DC143C?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-Vector%20Intro-0A0A0A?style=flat-square)](https://gsap.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-DC143C?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[GitHub Profile](https://github.com/guptapriyanshu0101) · [Contact](mailto:guptapriyanshu0101@gmail.com)

</div>

---

## About the Creator

<table>
  <tr>
    <td width="190" align="center">
      <img src="./public/assets/aistudio/file_0000000036c89208a3763b708ea940e7_c623de2a.png" alt="Priyanshu Ishwarchand Gupta" width="160" />
    </td>
    <td>
      <h3>Priyanshu Ishwarchand Gupta</h3>
      <p>
        First-year <strong>Information Technology Engineering</strong> student at <strong>Thakur College of Engineering and Technology (TCET), Mumbai</strong>, and founder of a media &amp; digital-services agency serving <strong>10 active clients</strong> across web development, e-commerce storefronts, and AR/QR hospitality solutions.
      </p>
      <p>
        Cleared the online round and placed <strong>7th (Top 10) at the IIT Bombay Atomic Hackathon Grand Finale</strong>, working on a 220 kV transmission-line selective fault-protection concept.
      </p>
    </td>
  </tr>
</table>

---

## Visual Highlights

### Architecture in Motion — Interactive 3D Core

<img src="./src/assets/images/readme_3d_core_1798384233545.jpg" alt="Precision machined 3D orbital core showcase" width="100%" />

Drag to orbit a multi-layered metallic titanium & ruby-optical gyroscope surrounded by 28 beveled hexagonal micro-modules with rotating chrome collars. Switch live between **Core**, **ESP32 Hardware**, and **220 kV Grid** modes.

---

## Key Features

- **Razor-Sharp Vector Intro Animation:** Full-screen `Six Caps` single-line **PRIYANSHU** reveal with a GSAP-driven **pure SVG `viewBox` exponential zoom** straight through the crimson **P** stem — zero pixel blur on any screen size.
- **Interactive Crimson Hero:** Studio-lit portrait on a dark obsidian & backlit crimson glass-block 3D backdrop (`Three.js`), paired with **twin vertical interactive letter columns** (`PRIYANSHU` | `GUPTA`) on desktop and a single-line centered layout on mobile.
- **Butter-Smooth 60fps Scrolling:** Powered by **Lenis** inertial scrolling, zero scroll-time React re-renders (all parallax driven directly via GPU-composited DOM refs), and automatic `IntersectionObserver` pausing of off-screen WebGL scenes.
- **Seamless Footer Marquee:** Continuous right-to-left GPU-accelerated **PRIYANSHU GUPTA** marquee banner accented with crimson diamonds (pauses gently on hover).
- **Project Case-Study Drawer:** Filterable **Web & Commerce** and **Hardware & Sim** showcase with slide-over detail panels and keyboard `ESC` support.
- **Direct Contact Workflow:** One-click email copy and clean message composer generating a pre-filled `mailto:` draft.
- **Accessible & Reduced-Motion Aware:** Respects `prefers-reduced-motion` across intro, reveals, parallax, WebGL motion, and marquee animations.

---

## Featured Projects

| # | Project | Category | Summary | Link |
|---|---------|----------|---------|------|
| 01 | **IT-ADDA (NexusIT)** | Web Platform | Student community hub with profiles, batch directory, notes requests, polls & leaderboard. | [itadda.vercel.app](https://itadda.vercel.app) |
| 02 | **Stationery Print Kiosk** | Product Workflow | QR-based document upload & 4-digit OTP print-release workflow for stationery stores. | Case study in app |
| 03 | **Exam Book Store** | E-Commerce | Online used-book storefront for MHT-CET, JEE & Boards serving 25+ students. | [exambookstore.vercel.app](https://exambookstore.vercel.app) |
| 04 | **Deskbot / Arch** | Hardware | Compact ESP32 desktop robot concept with OLED display, touch input & buzzer. | Case study in app |
| 05 | **E-Commerce Stores** | Client Work | Production digital storefronts built for local businesses. | Private client builds |
| 06 | **1D Power Grid Simulation** | Simulation | MATLAB Simulink & Repeat Vision power-system model from IIT Bombay Atomic Hackathon. | Case study in app |

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4 |
| **3D & Graphics** | Three.js (`InstancedMesh`, `MeshPhysicalMaterial`, `RoomEnvironment`, `OrbitControls`) |
| **Motion** | GSAP (vector SVG `viewBox` timeline), Lenis inertial smooth scroll |
| **Icons & Fonts** | Lucide React, Google Fonts (`Six Caps`, `Syne`, `Outfit`, `IBM Plex Mono`) |

---

## Project Structure

```text
.
├── public/
│   └── assets/
│       └── aistudio/              # Studio portrait & resume PDF
├── src/
│   ├── assets/
│   │   └── images/                # README showcase visuals
│   ├── components/
│   │   ├── CustomCursor.tsx       # Lerped desktop pointer accent
│   │   ├── HeroScene3D.tsx        # Backlit crimson 3D glass-block wall
│   │   ├── IntroOverlay.tsx       # Pure vector SVG P-zoom intro
│   │   ├── Navbar.tsx             # Floating rounded navigation bar
│   │   ├── ProjectCardVisual.tsx  # Crimson-lit project preview cards
│   │   ├── ProjectModal.tsx       # Slide-over case-study drawer
│   │   └── ShowcaseStage3D.tsx    # Interactive metallic 3D orbital core
│   ├── data/
│   │   └── portfolio.ts           # Verified profile, experience & project data
│   ├── App.tsx                    # Main layout & scroll-linked parallax
│   ├── index.css                  # Design tokens, gradients & marquee styles
│   └── main.tsx                   # React entry point
├── .env.example                   # Empty placeholders only (no secrets)
├── .gitignore                     # Blocks env files, keys & secret folders
├── index.html                     # Document entry, SEO meta & fonts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Security & Credentials

- **No API keys, tokens, passwords, or private credentials** are hardcoded or exposed anywhere in this repository.
- This portfolio runs as a **100% client-side static application** (it does not make secret-authenticated API calls).
- `.env.example` contains **placeholder strings only** (`MY_GEMINI_API_KEY`, `MY_APP_URL`).
- `.gitignore` explicitly excludes `.env`, `.env.*`, `*.pem`, `*.key`, `*.crt`, `*.p12`, `*.secret`, `secrets/`, and `credentials.json`.

> **Optional Single-Folder GitHub Layout (`portfolio/`):**
> This project keeps `package.json`, `index.html`, and `src/` at the root so AI Studio and Vite build out of the box. If you prefer a single `portfolio/` folder on GitHub after cloning locally:
> ```bash
> mkdir portfolio
> git mv index.html package.json tsconfig.json vite.config.ts metadata.json src public .env.example portfolio/
> git commit -m "Organize app inside portfolio directory"
> ```
> Then set **Root Directory** to `portfolio` in your Vercel / Netlify project settings.

---

## Suggested GitHub Repository Description

> **3D interactive portfolio of Priyanshu Gupta — IT Engineering student at TCET Mumbai, agency founder, and IIT Bombay Atomic Hackathon Top 10 finalist. Built with React, TypeScript, Three.js, GSAP & Lenis featuring a razor-sharp vector intro, backlit 3D crimson glass wall, machined orbital core, and silky scroll parallax.**

---

## License

Designed and built for **Priyanshu Ishwarchand Gupta** · [guptapriyanshu0101@gmail.com](mailto:guptapriyanshu0101@gmail.com)
