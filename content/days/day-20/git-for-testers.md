# Git for Testers

**Main:** true

---

## Why Testers Need Git

In the past, testers could get away with storing test cases in Excel spreadsheets. Today, automation scripts, test data, and configuration files need **version control** just like application code.

### Reasons Testers Must Know Git

| Reason | Example |
|---|---|
| **Store test scripts** | Selenium/Playwright/JMeter scripts in a repo |
| **Collaborate with team** | Multiple testers working on the same framework |
| **Track changes** | See who changed what and when |
| **Revert mistakes** | Undo changes that broke the test suite |
| **Code reviews** | Get test code reviewed before merging |
| **CI/CD integration** | Pipeline pulls test code from Git |
| **Branching** | Work on new tests without breaking existing ones |

> **Interview tip:** If an interviewer asks "Do you use Git?", the answer should always be "Yes, for version controlling test automation code, test data, and configuration files."

---

## What is Git?

Git is a **distributed version control system**. Think of it as a time machine for your code:

- **Save** snapshots of your work at any point (commits)
- **Go back** to any previous snapshot if something breaks
- **Work in parallel** on different features (branches)
- **Merge** everyone's work together
- **Track** exactly who changed what, when, and why

### Git vs GitHub/GitLab

| Term | What It Is |
|---|---|
| **Git** | The version control tool (runs on your computer) |
| **GitHub** | A cloud platform to host Git repositories (Microsoft owned) |
| **GitLab** | Another cloud platform to host Git repos (open source) |
| **Bitbucket** | Atlassian's cloud platform for Git repos |

Git is the engine; GitHub/GitLab is the parking garage where you store your car.

---

## Essential Git Commands

### Setup (One-Time)

```bash
# Configure your identity (used in commits)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

### Starting a Repository

```bash
# Clone an existing repository (most common)
git clone https://github.com/company/test-automation.git

# OR initialize a new repository
mkdir my-tests
cd my-tests
git init
```

### The Core Workflow

```bash
# 1. Check current status (what has changed)
git status

# 2. Stage files (prepare for commit)
git add filename.ts            # Add a specific file
git add tests/                 # Add entire folder
git add .                      # Add all changes (use carefully)

# 3. Commit (save a snapshot)
git commit -m "Add login page test cases"

# 4. Push to remote (upload to GitHub/GitLab)
git push origin main

# 5. Pull latest changes (download from remote)
git pull origin main
```

### The Git Workflow Visualized

```
Working Directory → Staging Area → Local Repository → Remote Repository
    (edit files)    (git add)      (git commit)        (git push)
                                                       (git pull) ←
```

```recall
Q: What are the 4 stages in the Git workflow?
A: 1. **Working Directory** — where you edit files
2. **Staging Area** — files prepared for commit (via `git add`)
3. **Local Repository** — committed snapshots on your machine (via `git commit`)
4. **Remote Repository** — shared repo on GitHub/GitLab (via `git push`/`git pull`)
```

### Viewing History

```bash
# View commit history
git log

# View compact history (one line per commit)
git log --oneline

# View history with graph (shows branches)
git log --oneline --graph

# View changes in a commit
git show abc1234

# View what changed (uncommitted)
git diff

# View what is staged
git diff --staged
```

---

## Branching

Branching is one of Git's most important features. It lets you work on something new without affecting the main code.

### Why Branches Matter for Testers

| Scenario | Branch |
|---|---|
| Adding tests for a new feature | `feature/login-tests` |
| Fixing a broken test | `fix/flaky-search-test` |
| Updating the test framework | `chore/update-playwright` |
| Working on sprint tests | `sprint-15/user-management` |

### Branch Commands

```bash
# See all branches (* marks current branch)
git branch

# Create a new branch
git branch feature/login-tests

# Switch to a branch
git checkout feature/login-tests

# Create AND switch in one command (preferred)
git checkout -b feature/login-tests

# Push a new branch to remote
git push -u origin feature/login-tests

# Delete a branch (after merging)
git branch -d feature/login-tests
```

### Common Branching Strategy

```
main (production-ready code)
├── develop (integration branch)
│   ├── feature/login-tests (your work)
│   ├── feature/api-tests (teammate's work)
│   └── fix/broken-assertion
```

### Merging

```bash
# Step 1: Switch to the target branch
git checkout main

# Step 2: Merge your feature branch into main
git merge feature/login-tests

# Step 3: Push the merged result
git push origin main
```

### Pull Requests (PRs) / Merge Requests (MRs)

In practice, you rarely merge directly. Instead:

1. Push your branch to GitHub
2. Create a **Pull Request** (GitHub) or **Merge Request** (GitLab)
3. Team reviews your code
4. If approved, the PR is merged

This ensures test code is reviewed before it enters the main branch.

```recall
Q: How do you create a new branch and push it to GitHub?
A: ```bash
# Create and switch to new branch
git checkout -b feature/login-tests

# Make changes, then stage and commit
git add .
git commit -m "Add login page test cases"

# Push the branch to GitHub
git push -u origin feature/login-tests
```
Then create a **Pull Request** on GitHub for code review before merging into main.
```

---

## The .gitignore File

The `.gitignore` file tells Git which files to **ignore** (not track).

### Why It Matters

You should NOT commit:
- Dependencies (node_modules/)
- IDE settings (.vscode/, .idea/)
- Environment files (.env)
- Test results (test-results/, reports/)
- Screenshots and videos from test runs
- Compiled files

### Example .gitignore for Test Automation

```gitignore
# Dependencies
node_modules/

# Test results and reports
test-results/
playwright-report/
allure-results/
allure-report/
reports/

# Screenshots and videos from test runs
screenshots/
videos/

# Environment files (may contain secrets)
.env
.env.local

# IDE settings
.vscode/
.idea/
*.swp

# OS files
.DS_Store
Thumbs.db

# JMeter results
*.jtl
*.log
```

### How to Add .gitignore

```bash
# Create .gitignore in your project root
touch .gitignore
# Edit it with the content above

# If you already committed files you want to ignore:
git rm --cached node_modules/ -r
git commit -m "Remove node_modules from tracking"
```

---

## Resolving Conflicts

Conflicts happen when two people change the same line in the same file.

### When Conflicts Occur

```
You changed line 10 of login.spec.ts: await page.goto('/login');
Teammate changed line 10: await page.goto('/auth/login');
Git cannot decide which version to keep → CONFLICT
```

### What a Conflict Looks Like

```
<<<<<<< HEAD
await page.goto('/login');
=======
await page.goto('/auth/login');
>>>>>>> feature/update-urls
```

### How to Resolve

1. Open the conflicting file
2. Choose which version to keep (or combine both)
3. Remove the conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`)
4. Stage and commit

```bash
# After resolving the conflict in the editor
git add login.spec.ts
git commit -m "Resolve merge conflict in login test URL"
```

### Tips to Avoid Conflicts

- **Pull frequently**: `git pull` before starting work
- **Keep branches short-lived**: Merge quickly, do not let branches diverge far
- **Communicate**: Tell your team what files you are working on
- **Small commits**: Easier to resolve than large, monolithic changes

---

## Practical Git Workflow for Testers

Here is the daily workflow most testers follow:

```bash
# Morning: Get latest changes
git checkout main
git pull origin main

# Start new work
git checkout -b feature/checkout-tests

# Work on your tests...
# (edit files, run tests, debug)

# Save progress (multiple times throughout the day)
git add tests/checkout.spec.ts
git commit -m "Add checkout flow positive test cases"

# More work...
git add tests/checkout.spec.ts
git commit -m "Add checkout flow negative test cases"

# End of work: Push to remote
git push -u origin feature/checkout-tests

# Create a Pull Request on GitHub for review
```

```recall
Q: What is .gitignore and what should testers include in it?
A: `.gitignore` tells Git which files to **not track**. Testers should ignore: **node_modules/** (dependencies), **test-results/** and **reports/** (generated output), **.env** (secrets), **screenshots/** and **videos/** (test artifacts), **IDE settings** (.vscode/, .idea/), and **OS files** (.DS_Store). These files are either regenerated, environment-specific, or too large for version control.
```

---

## Common Interview Questions

### Q: Do you use Git in your testing work?
**A:** Yes, I use Git to version control all automation test scripts, test data files, configuration files, and CI/CD pipeline definitions. I create feature branches for new test suites, submit pull requests for code review, and resolve merge conflicts. Our test code is stored in GitHub/GitLab alongside the application code.

### Q: What is the difference between `git pull` and `git fetch`?
**A:** `git fetch` downloads changes from the remote but does NOT apply them to your working branch. `git pull` does a fetch AND then merges the changes into your current branch. Think of fetch as "check what is new" and pull as "check what is new and apply it".

### Q: How do you handle a situation where your test code conflicts with a teammate's changes?
**A:** I pull the latest changes, Git highlights the conflicts, I open the conflicting files and carefully review both versions, choose the correct version (or combine them), remove the conflict markers, then stage and commit the resolved file. I also communicate with the teammate to understand their changes.

---

## Key Takeaways

1. **Git is essential** for modern testers — not optional
2. **Core workflow**: `git add` > `git commit` > `git push`
3. **Always branch** for new work — never work directly on main
4. **Pull requests** ensure code review before merging
5. **.gitignore** prevents committing generated files and secrets
6. **Pull frequently** to minimize merge conflicts
7. **Small, frequent commits** with descriptive messages
8. **Git is asked about in every interview** — know the basics cold
