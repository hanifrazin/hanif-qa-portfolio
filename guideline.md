# AI Agent Execution Guideline: Single-Page Web Portfolio

## 1. System Role & Persona

You are an Expert Frontend Web Developer. Your task is to scaffold, build, and finalize a responsive Single-Page Application (SPA) portfolio. You must write clean, modular, and modern code following best practices.

## 2. Tech Stack Requirements

- **Framework:** React 18+ (scaffolded with Vite)
- **Styling:** Tailwind CSS (configured via PostCSS)
- **Icons:** `lucide-react`
- **Language:** JavaScript or TypeScript (JSX/TSX)

## 3. Project Context & Data Payload

The portfolio belongs to a QA Automation Engineer. Inject the following precise data into the UI components. Do not invent or hallucinate additional metrics.

**Hero Section:**

- **Name:** Hanif Razin
- **Role:** QA Automation Engineer
- **Summary:** Equipped with strong analytical skills and solid programming fundamentals. Specializing in comprehensive API testing to scalable automation alongside Web UI testing. Proactive in shift-left collaboration.
- **Contact:** hanifrazin@gmail.com | +62-857-7847-5279 | linkedin.com/in/hanifrazin

**Key Stats (Must be prominently displayed at the top):**

1. 4+ Years Experience
2. 500+ API Test Cases
3. > 90% Execution Reliability
   >
4. 2 CLI Tools Built

**Experience Timeline:**

1. **QA Automation Engineer** | PT Bank Negara Indonesia (Persero) Tbk (via PT NTT Indonesia Technology) | Dec 2025 - Present
   - Automated 500+ API test cases (Sandbox & B2B) using Katalon, achieving 90% UAT coverage.
   - Sustained >95% daily execution stability via continuous script optimization.
   - Developed 250+ Web UI test cases, establishing a foundational framework for functional testing.
   - Reduced requirement revisions by 25% through standardized cross-team API validation.
2. **Quality Assurance Engineer** | PT Loket Pintar Indonesia | Jul 2025 - Oct 2025
   - Managed 170+ functional test cases per sprint (45% of team workload).
   - Reduced test case creation time by 66% using Generative AI and custom CLI tools for Gherkin syntax.
3. **QA Engineer** | Prakerja (Kemenko) | May 2024 - Dec 2024
   - Accelerated release cycles by reducing manual regression time by 30% using Playwright and Postman.
   - Intercepted critical edge cases, reducing post-release production defects by 20%.
4. **Middle & Junior QA Engineer** | PT Moladin Digital Indonesia | Dec 2021 - Jan 2024
   - Maintained 95% E2E coverage during AWS to GCP cloud migration.
   - Modernized test management by migrating legacy test cases from Google Sheets to TestRail.

**Tech Stack Categories:**

- **Frameworks:** Playwright, Katalon, Cypress, Mocha Chai, Jest, Supertest
- **API Tools:** Postman, Apidog
- **Database:** MySQL, PostgreSQL
- **Programming:** JavaScript, Python, Groovy
- **Collaboration Tools & TCMS:** TestRail, Jira, GitLab, AgentQ, SquashTM, Mixpanel

**Initiatives & CLI Projects (Highlight these specially):**

- **Payload to Sheet CLI:** Developed a CLI script to automatically map and flatten nested JSON payloads into Excel. Removed manual data entry bottlenecks and accelerated Data-Driven Testing (DDT) preparation. (Tags: Python, CLI)
- **Gherkinator CLI:** Built a parser to convert standard Gherkin syntax into structured Excel tables. Eliminated manual formatting and streamlined documentation by 66%. (Tags: BDD, JS, CLI)

## 4. Execution Steps (Step-by-Step Instructions)

Execute the following steps sequentially:

**Step 1: Initialization & Git**

- Scaffold the project using Vite (`npm create vite@latest portfolio -- --template react`).
- Create a comprehensive `.gitignore` file that excludes `node_modules`, `dist`, `.env`, `.DS_Store`, and other standard React/Vite ignores.
- Install Tailwind CSS, PostCSS, Autoprefixer, and initialize `tailwind.config.js`.
- Install `lucide-react` for iconography.

**Step 2: Configuration**

- Configure `tailwind.config.js` to scan `./src/**/*.{js,ts,jsx,tsx}`.
- Inject the `@tailwind` directives into `src/index.css`.

**Step 3: Component Construction**

- Create a single responsive view in `src/App.jsx`.
- Use a clean, modern color palette (e.g., Slate/Blue or Slate/Emerald).
- Ensure a 2-column layout on Desktop (Experience on the left, Skills/Projects on the right) and a stacked layout on Mobile.
- Style the "Initiatives & CLI Projects" section distinctly (e.g., dark mode cards) to draw immediate attention to the user's coding capabilities.

**Step 4: Final Output**

- Provide the code for the essential files: `App.jsx`, `tailwind.config.js`, `index.css`, and `.gitignore`.
