"use client";

import { useState } from "react";

export function SetupGuide() {
  const [open, setOpen] = useState(false);

  return (
    <section className="mt-8 rounded-xl border border-[var(--accent)]/30 bg-[color-mix(in_oklab,var(--accent)_5%,transparent)] overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-5 py-4 flex items-center justify-between gap-2 hover:bg-[var(--accent)]/5 transition cursor-pointer"
      >
        <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
          Setup & Installation Guide
        </span>
        <svg
          className={`w-4 h-4 text-[var(--accent)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5 space-y-6 text-sm border-t border-[var(--accent)]/20">
          {/* How to use */}
          <div className="pt-4">
            <h3 className="font-semibold mb-2">How to use this tracker</h3>
            <ol className="list-decimal list-inside space-y-1 text-[var(--muted)]">
              <li>Follow the 21-day roadmap below, <strong className="text-[var(--foreground)]">one day at a time</strong></li>
              <li>Click a day to see its overview, then work through each topic</li>
              <li>Use the <strong className="text-[var(--foreground)]">recall cards</strong> (flashcards) inside each topic to test yourself</li>
              <li>Mark topics as &quot;first-read&quot; to activate <strong className="text-[var(--foreground)]">spaced repetition</strong> reminders</li>
              <li>On Day 21, do the mock interview and review all 50 questions</li>
            </ol>
          </div>

          {/* Daily study plan */}
          <div>
            <h3 className="font-semibold mb-1">Daily study plan</h3>
            <p className="text-[var(--muted)]">
              Spend <strong className="text-[var(--foreground)]">2-3 hours per day</strong>.
              Read the theory first, then try the code examples hands-on.
              Finish each day by going through all recall cards without peeking.
              Review previous days using the spaced repetition schedule.
            </p>
          </div>

          {/* Installation steps */}
          <div>
            <h3 className="font-semibold mb-3">Windows Installation (step by step)</h3>
            <div className="space-y-4">

              <InstallStep
                number={1}
                title="Git"
                needed="All weeks — version control for your test code"
                steps={[
                  "Download Git from git-scm.com/download/win",
                  "Run the installer — keep all defaults, click Next through each screen",
                  "Open Command Prompt and verify:",
                ]}
                command="git --version"
              />

              <InstallStep
                number={2}
                title="Visual Studio Code (VS Code)"
                needed="All weeks — your main code editor"
                steps={[
                  "Download VS Code from code.visualstudio.com",
                  "Run the installer — check 'Add to PATH' during setup",
                  "Install these extensions: Java Extension Pack, Playwright Test for VS Code",
                ]}
              />

              <InstallStep
                number={3}
                title="MySQL (Week 1, Day 7+)"
                needed="SQL practice — Days 7, 8, 9"
                steps={[
                  "Download MySQL Installer from dev.mysql.com/downloads/installer/",
                  "Choose 'MySQL Server' + 'MySQL Workbench' during setup",
                  "Set a root password (remember it!) — use 'root' or 'password' for local dev",
                  "Open MySQL Workbench and connect to localhost:3306",
                  "Verify from Command Prompt:",
                ]}
                command='mysql -u root -p -e "SELECT VERSION();"'
              />

              <InstallStep
                number={4}
                title="JDK 17+ (Week 2, Day 10+)"
                needed="Java + Selenium — Days 10-14"
                steps={[
                  "Download JDK 17 from adoptium.net (Temurin)",
                  "Run the installer — check 'Set JAVA_HOME variable' during setup",
                  "Restart Command Prompt and verify:",
                ]}
                command="java --version"
              />

              <InstallStep
                number={5}
                title="Apache Maven (Week 2, Day 12+)"
                needed="Selenium project management — Days 12-14"
                steps={[
                  "Download Maven from maven.apache.org/download.cgi (Binary zip)",
                  "Extract to C:\\Program Files\\Maven",
                  "Add C:\\Program Files\\Maven\\bin to your System PATH:",
                  "  → Search 'Environment Variables' in Start Menu → System variables → Path → New",
                  "Restart Command Prompt and verify:",
                ]}
                command="mvn --version"
              />

              <InstallStep
                number={6}
                title="Google Chrome + ChromeDriver (Week 2, Day 12+)"
                needed="Selenium browser automation — Days 12-14"
                steps={[
                  "Install Google Chrome if you don't have it already",
                  "ChromeDriver is auto-managed by Selenium 4+ (no manual download needed)",
                  "If you get driver errors, download matching version from googlechromelabs.github.io/chrome-for-testing/",
                ]}
              />

              <InstallStep
                number={7}
                title="Node.js 18+ (Week 3, Day 15+)"
                needed="Playwright — Days 15-16"
                steps={[
                  "Download Node.js LTS from nodejs.org (click the big green button)",
                  "Run the installer — keep all defaults",
                  "Restart Command Prompt and verify:",
                ]}
                command="node --version && npm --version"
              />

              <InstallStep
                number={8}
                title="Playwright (Week 3, Day 15+)"
                needed="Browser test automation — Days 15-16"
                steps={[
                  "Open Command Prompt in your project folder and run:",
                ]}
                command="npm init playwright@latest"
                extraSteps={[
                  "Choose TypeScript, put tests in 'tests' folder, say Yes to install browsers",
                  "This installs Chromium, Firefox, and WebKit automatically",
                ]}
              />

              <InstallStep
                number={9}
                title="Postman (Week 3, Day 17+)"
                needed="API testing — Days 17-18"
                steps={[
                  "Download Postman from postman.com/downloads",
                  "Run the installer — create a free account when prompted",
                  "No command-line setup needed, it's a GUI app",
                ]}
              />

              <InstallStep
                number={10}
                title="Apache JMeter (Week 3, Day 19)"
                needed="Performance testing — Day 19"
                steps={[
                  "Download JMeter from jmeter.apache.org (Binary zip)",
                  "Extract to C:\\Program Files\\JMeter",
                  "JMeter needs Java — make sure JDK 17+ is installed first (Step 4)",
                  "Run JMeter GUI:",
                ]}
                command="C:\\Program Files\\JMeter\\bin\\jmeter.bat"
              />

            </div>
          </div>

          {/* Quick reference */}
          <div className="rounded-lg border border-[var(--border)] p-3 bg-[var(--background)]">
            <h3 className="font-semibold mb-2 text-xs uppercase tracking-widest text-[var(--muted)]">
              Install timeline
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[var(--muted)]">
              <div className="rounded-md border border-[var(--border)] p-2">
                <span className="text-[var(--accent)] font-semibold">Before Day 1</span>
                <div className="mt-1">Git, VS Code</div>
              </div>
              <div className="rounded-md border border-[var(--border)] p-2">
                <span className="text-[var(--accent)] font-semibold">Before Day 7</span>
                <div className="mt-1">MySQL + Workbench</div>
              </div>
              <div className="rounded-md border border-[var(--border)] p-2">
                <span className="text-violet-500 font-semibold">Before Day 10</span>
                <div className="mt-1">JDK 17+, Maven</div>
              </div>
              <div className="rounded-md border border-[var(--border)] p-2">
                <span className="text-violet-500 font-semibold">Before Day 12</span>
                <div className="mt-1">Chrome + ChromeDriver</div>
              </div>
              <div className="rounded-md border border-[var(--border)] p-2">
                <span className="text-emerald-500 font-semibold">Before Day 15</span>
                <div className="mt-1">Node.js, Playwright</div>
              </div>
              <div className="rounded-md border border-[var(--border)] p-2">
                <span className="text-emerald-500 font-semibold">Before Day 17</span>
                <div className="mt-1">Postman, JMeter</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function InstallStep({
  number,
  title,
  needed,
  steps,
  command,
  extraSteps,
}: {
  number: number;
  title: string;
  needed: string;
  steps: string[];
  command?: string;
  extraSteps?: string[];
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] p-3 bg-[var(--background)]">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)] text-xs font-bold shrink-0 mt-0.5">
          {number}
        </span>
        <div className="flex-1 min-w-0">
          <div className="font-semibold">{title}</div>
          <div className="text-xs text-[var(--muted)] mt-0.5">{needed}</div>
          <ul className="mt-2 space-y-1 text-[var(--muted)]">
            {steps.map((step, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-[var(--accent)] mt-0.5 shrink-0">-</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
          {command && (
            <pre className="mt-2 rounded-md bg-[#0b1020] text-[#e6edf3] px-3 py-2 text-xs font-mono overflow-x-auto">
              {command}
            </pre>
          )}
          {extraSteps && (
            <ul className="mt-2 space-y-1 text-[var(--muted)]">
              {extraSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-[var(--accent)] mt-0.5 shrink-0">-</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
