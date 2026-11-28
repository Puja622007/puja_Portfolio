# Premium Personal Portfolio Website

A premium, modern, and fully responsive Personal Portfolio Website designed for **Puja Sri Laxmi Priya Jakkapu**, featuring smooth animations, glassmorphism, responsive navigation, dark/light theme options, and an interactive layout showcasing achievements, skills, and projects.

## 🌟 Key Features

- **Dark Theme by Default:** Sleek, high-contrast dark palette with an accessible Light/Dark theme toggle.
- **Flagship Project Showcase:** A dedicated, visually prominent **Featured Project** section showcasing the *AI Resume Analyzer & Job Matcher* platform, complete with glowing badges and an interactive dashboard mock interface.
- **Interactive Background Particles:** Low-overhead HTML Canvas particle animation responding to mouse cursor coordinates.
- **Custom Cursor Trailing Ring:** Custom trailing pointer dot and hover-expand rings (suppressed automatically on touch-based mobile screens).
- **Sticky Glassmorphism Navbar:** Translucent navbar featuring scroll spy active section tracking and a top horizontal page-scroll progress indicator.
- **Skills Grid with Level Gauges:** Categorized technical expertise nodes complete with entrance viewport slide animations.
- **Combined Educational & Internship Timelines:** Space-saving side-by-side timeline cards representing academic history and Google/AWS virtual internships.
- **Interactive Certification Modal:** An overlay credential verification screen loaded dynamically upon tapping on any course certificate card.
- **Responsive Contact Console:** Floating label input validations with mock client-side transmission state notifications.

---

## 🛠️ Technology Stack

- **Framework:** [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/) (FontAwesome, SimpleIcons)
- **Deployment Platform:** [Vercel](https://vercel.com/)

---

## 📂 Project Structure

```
FUTURE_FS_01/
├── public/
│   ├── favicon.svg          # Custom SVG monogram initials favicon
│   ├── avatar.png           # Profile graphic illustration
│   └── resume.pdf           # Placeholder CV download target
├── src/
│   ├── components/          # Page sections & utility components
│   │   ├── About.jsx        # Summary narrative & key metric cards
│   │   ├── Achievements.jsx # Hackathon award card
│   │   ├── CanvasParticles.jsx # Animated canvas backdrop
│   │   ├── Certifications.jsx # Interactive course credentials
│   │   ├── Contact.jsx      # Contact form with input validation
│   │   ├── CustomCursor.jsx # Interactive trailing cursor
│   │   ├── Education.jsx    # School timelines
│   │   ├── FeaturedProject.jsx # Flagship project layout
│   │   ├── Footer.jsx       # Connect hooks and Back-to-Top trigger
│   │   ├── Hero.jsx         # Typist greetings & CTA hubs
│   │   ├── Internships.jsx  # Internship log
│   │   ├── Loader.jsx       # Initial percentage count-up preloader
│   │   ├── Navbar.jsx       # Header navigation & theme switch
│   │   └── Projects.jsx     # Secondary grids & filters
│   ├── context/
│   │   └── ThemeContext.jsx # Light/Dark mode state machine
│   ├── App.jsx              # Section assembly router
│   ├── index.css            # Tailwind directives & global styling declarations
│   └── main.jsx             # DOM mounting entry point
├── vercel.json              # SPA catch-all rewrite config
├── tailwind.config.js       # Custom configurations
├── vite.config.js           # Vite configuration with Tailwind plugin
└── package.json             # Core dependency packages
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js (v18+)** and **npm** installed on your system.

### Local Installation

1. **Clone the repository or navigate to the workspace directory:**
   ```bash
   cd FUTURE_FS_01
   ```

2. **Install node dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173` to view the website.

4. **Verify production compiling:**
   ```bash
   npm run build
   ```

---

## 📦 Deployment to Vercel

The website is fully configured and ready to build on **Vercel**:

1. Initialize a Git repository, commit the files, and push to GitHub/GitLab.
2. Sign in to your [Vercel Dashboard](https://vercel.com/).
3. Click **New Project** and import the repository.
4. Select **Vite** as the Framework Preset (Vercel will auto-detect settings).
5. Leave build configurations as default:
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click **Deploy**. Vercel will parse the SPA catch-all rewrites in `vercel.json` and serve the site globally on edge nodes.
