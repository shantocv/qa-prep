# QA Prep Tracker — 21-Day Software Test Engineer Interview Prep

A self-paced learning app with 21 days of structured content covering manual testing, SQL, Selenium, Playwright, API testing, JMeter, CI/CD, and interview prep. Built with Next.js — runs locally in your browser.

## Prerequisites

- **Node.js 18+** — download from [nodejs.org](https://nodejs.org) (click the LTS button)
- **Git** — download from [git-scm.com](https://git-scm.com/download/win)

Verify both are installed:

```bash
node --version
git --version
```

## Setup

```bash
# 1. Clone the repo
git clone <repo-url> qa-prep
cd qa-prep

# 2. Install dependencies (use pnpm, npm, or yarn)
pnpm install
# or
npm install

# 3. Start the dev server
pnpm dev
# or
npm run dev
```

Open **http://localhost:3020** in your browser.

## What's Inside

| Week | Days | Topics |
|------|------|--------|
| **1** | 1-7 | Testing fundamentals, types of testing, test case design, test planning, defect management, Agile/Scrum, SQL basics |
| **2** | 8-14 | SQL JOINs & advanced, Java basics & OOP, Selenium WebDriver, POM, TestNG |
| **3** | 15-21 | Playwright, API testing & Postman, JMeter, CI/CD & Git, mock interview with 50 top questions |

**84 topic files** / **26,500+ lines** of content / **242 recall flashcards**

## Features

- **Recall cards** — interactive flashcards on every topic (click to reveal answers)
- **Spaced repetition** — mark topics as read, get review reminders at 1, 4, 8, 15, 30 days
- **Progress tracking** — home page shows completion status per day
- **Dark mode** — follows your system preference
- **Setup guide** — collapsible installation guide with Windows steps for all tools (MySQL, JDK, Maven, Playwright, Postman, JMeter)

## Project Structure

```
qa-prep/
├── content/days/          # All learning content (markdown)
│   ├── day-1/             # Day folder
│   │   ├── index.md       # Day overview
│   │   ├── topic-one.md   # Topic file
│   │   └── topic-two.md
│   ├── day-2/
│   └── ...day-21/
├── src/
│   ├── app/               # Next.js pages (App Router)
│   ├── components/        # React components
│   └── lib/content.ts     # Reads markdown from filesystem
└── package.json
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server on port 3020 |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server on port 3020 |

## Adding or Editing Content

All content lives in `content/days/`. To edit a topic, open its `.md` file and save — changes appear instantly in the browser (hot reload).

To mark a day as active or done, edit its `index.md` and change the status line:

```markdown
**Status:** Planned       ← not started
**Status:** In progress   ← currently studying
**Status:** Done          ← completed
```

## Tech Stack

Next.js 16 / React 19 / Tailwind CSS 4 / react-markdown / highlight.js
