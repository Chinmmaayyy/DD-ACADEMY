# ♚ DD Chess Academy

A modern, responsive website for **DD Chess Academy** — a professional chess coaching institute founded and run by **Dipak Dhuri**, a FIDE-licensed National Arbiter and FIDE Trainer based in Dombivli, Maharashtra, India.

> *"Build Strategy. Build Confidence. Master the Game."*

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Contact](#contact)

---

## About

DD Chess Academy offers chess coaching for students aged **5 years and above**, across three levels:

- **Beginners** — Learn the fundamentals of the game
- **Intermediate** — Develop positional understanding and tactics
- **Advanced** — Sharpen endgames, openings, and competitive play

**Head Coach:** Dipak Dhuri
- FIDE ID: 25061305
- National Arbiter (Licensed since 2018)
- FIDE Trainer
- Standard Rating: 1716 | Rapid: 1703 | Blitz: 1701

**Class Timings:** 7:00 PM – 8:30 PM (Daily)

---

## Features

The website includes the following sections:

- **Hero** — Animated landing section with call-to-action buttons
- **About** — Coach profile, FIDE credentials, and academy philosophy
- **Testimonials** — Student and parent reviews
- **What Students Learn** — Curriculum overview (openings, tactics, endgames, etc.)
- **Benefits** — Key advantages of joining the academy
- **Class Timing** — Daily schedule at a glance
- **Locations** — Four centre locations across Dombivli (E) and Thakurli (E)
- **Gallery** — Photo gallery from academy events
- **Contact** — Phone and WhatsApp contact details
- **WhatsApp Button** — Persistent floating button for quick contact

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | Accessible UI components |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [React Router](https://reactrouter.com/) | Client-side routing |
| [Lucide React](https://lucide.dev/) | Icons |
| [Vitest](https://vitest.dev/) | Unit testing |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

```sh
# 1. Clone the repository
git clone https://github.com/Chinmmaayyy/DD-ACADEMY.git

# 2. Navigate into the project directory
cd DD-ACADEMY

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:8080` (or the port shown in your terminal).

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build the project for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check for code issues |
| `npm run test` | Run the test suite with Vitest |
| `npm run test:watch` | Run tests in watch mode |

---

## Project Structure

```
DD-ACADEMY/
├── public/                 # Static assets (images, robots.txt)
├── src/
│   ├── components/         # React UI components
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── LearnSection.tsx
│   │   ├── BenefitsSection.tsx
│   │   ├── TimingSection.tsx
│   │   ├── LocationsSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   ├── pages/              # Page components (Index, NotFound)
│   ├── test/               # Test setup and unit tests
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

---

## Contact

**DD Chess Academy**
- 📞 Phone / WhatsApp: [+91 99206 05578](tel:+919920605578)
- 📍 Dombivli (E) & Thakurli (E), Maharashtra, India

**Locations:**
1. Atharva Playgroup — Devikrupa Bungalow, Nandivali Road, Dombivli (E)
2. Atharva Playgroup — A/01, Prathamesh Apartment, 90 Feet Circle Road, Thakurli (E)
3. Little Krishna's Preschool & Kidzcare — Anand Deep Bldg, Dombivli (E)
4. SMV Art Hub — Regency Anantam, Dombivli (E)
