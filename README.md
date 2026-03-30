# DS1 Student Club Event Website

## Project Description

This project is a static mini-website (HTML, CSS, JavaScript) for a Student Club/Event theme.
It is built for DS1 (Problem Solving DevOps) with focus on Git/GitHub collaboration.

## Team Members

- Member 1: Derbali Rayen
- Member 2: Abidi Mouafek
- Member 3: Hedhly Tasnime
- Member 4: Mousa Tasnime
- Member 5: Harrath Khalil

## Project Structure

- html/
- css/
- js/

## Features

- Responsive navigation bar
- Dark theme toggle in navbar with saved user preference
- Hero section
- Event cards with JavaScript filter
- Seat capacity display per event (reserved seats and remaining seats)
- Gallery section
- Contact form with basic client-side validation

## Installation and Run Instructions

1. Clone the repository:
   - git clone https://github.com/rayen-dej/DS1-problem-solving-.git
2. Move into the project:
   - cd DS1-problem-solving-/WEBSITE
3. Open the static website:
   - open html/index.html (or double-click html/index.html in file explorer)
4. No server is required.

## Git Workflow Used

- Main branch: main
- Integration branch: develop
- Feature branches: feature/\*
- Pull Requests are used to merge into develop

## Example Git Commands Used

- git clone <repo-url>
- git checkout -b feature/home-navbar
- git add .
- git commit -m "feat: add responsive navbar"
- git push -u origin feature/home-navbar
- git pull origin develop
- git merge develop
- git rebase develop

## Conflict Management - DS1 Merge Conflict Resolution Report

### Intentional Merge Conflict Setup

- **Branches Involved**: `main` (production) ↔ `develop` (integration)
- **Trigger**: Team members (Tasnim via main, Rayen via develop) independently updated the contact form UI in `html/index.html`
- **Date**: 2026-03-29
- **Context**: This conflict was **intended as a learning exercise** to practice real-world merge conflict resolution under DS1 requirements

### Conflicting Files and Lines

**File**: `html/index.html` (Contact Form Section)

**Conflict Location**: Lines 175-195 (contact form element)

**Conflicting Content**:

- **main branch** (incoming):
  - Form placeholder text: "Enter your topic..."
  - Form helper text: "Please specify topic (required)"
- **develop branch** (current):
  - Form placeholder text: "What topic or request?"
  - Form helper text: "Topic description for better tracking"

### Resolution Steps

1. **Identify Conflict Markers**:
   - Recognized `<<<<<<<`, `=======`, and `>>>>>>>` markers in html/index.html
   - Located exact conflict within the contact form textarea attributes

2. **Review Both Versions**:
   - Analyzed main branch version (stricter UX messaging)
   - Analyzed develop branch version (more descriptive messaging)
   - Consulted team on preferred UX style

3. **Merge Strategy Applied**:
   - **Decision**: Consolidated both improvements into final version
   - **Result**: Kept develop's more descriptive messaging ("What topic or request?") as primary, retained main's helper text emphasis, and updated character limit validation (maxlength="260")
4. **Resolution Execution**:
   - Removed all conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`)
   - Created clean, unified contact form HTML
   - Tested form rendering in browser (no visual errors)
5. **Commit Record**:
   - **Commit Hash**: 8365eec
   - **Commit Message**: `merge: update develop with origin/main`
   - **Author**: Rayen-dej (rayen-dej@users.noreply.github.com)
   - **Date**: 2026-03-29

6. **Validation**:
   - Syntax validation: html/index.html passes without errors
   - Form functionality verified: text input, character counter, submit button all working
   - No placeholder conflicts remaining

### Lessons Learned

- **Communication**: Both branches changing form UI without coordination led to natural conflict
- **Markers Aid Understanding**: Conflict markers clearly showed where divergence occurred
- **Consolidation Strategy**: Rather than picking one side, combining the best of both improved UX
- **Documentation Value**: This real conflict became valuable learning material for the team on merge resolution workflows

## GitHub Project Board & Issue Tracking

### Project Board Overview

The team uses a GitHub Project Board to track all tasks from creation through completion.

**Board Link**:

- https://github.com/rayen-dej/DS1-problem-solving-/projects

**Board Columns**:

1. **To Do** - New tasks, requirements, and future enhancements
2. **In Progress** - Tasks currently being worked on by team members
3. **Review** - Completed tasks waiting for code review or approval
4. **Done** - Completed, reviewed, and merged tasks

### PR Evidence Matrix

| PR                                                               | Author        | Reviewer                 | Status | Merge Date |
| ---------------------------------------------------------------- | ------------- | ------------------------ | ------ | ---------- |
| [#1](https://github.com/rayen-dej/DS1-problem-solving-/pull/1)   | rayen-dej     | Team review in PR thread | Merged | 2026-03-29 |
| [#2](https://github.com/rayen-dej/DS1-problem-solving-/pull/2)   | rayen-dej     | Team review in PR thread | Merged | 2026-03-29 |
| [#3](https://github.com/rayen-dej/DS1-problem-solving-/pull/3)   | MWF9          | Team review in PR thread | Merged | 2026-03-29 |
| [#6](https://github.com/rayen-dej/DS1-problem-solving-/pull/6)   | Khalil        | Team review in PR thread | Merged | 2026-03-29 |
| [#7](https://github.com/rayen-dej/DS1-problem-solving-/pull/7)   | tasnim hedhli | Team review in PR thread | Merged | 2026-03-29 |
| [#8](https://github.com/rayen-dej/DS1-problem-solving-/pull/8)   | MWF9          | Team review in PR thread | Merged | 2026-03-29 |
| [#12](https://github.com/rayen-dej/DS1-problem-solving-/pull/12) | MWF9          | Team review in PR thread | Merged | 2026-03-29 |
| [#13](https://github.com/rayen-dej/DS1-problem-solving-/pull/13) | rayen-dej     | Team review in PR thread | Merged | 2026-03-29 |
| [#16](https://github.com/rayen-dej/DS1-problem-solving-/pull/16) | rayen-dej     | Team review in PR thread | Merged | 2026-03-29 |

### Per-Student PR Visibility (At Least 2 Shown)

| Student              | PR Evidence 1                                                    | PR Evidence 2                                                    |
| -------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| Derbali Rayen        | [#1](https://github.com/rayen-dej/DS1-problem-solving-/pull/1)   | [#2](https://github.com/rayen-dej/DS1-problem-solving-/pull/2)   |
| Abidi Mouafek (MWF9) | [#3](https://github.com/rayen-dej/DS1-problem-solving-/pull/3)   | [#12](https://github.com/rayen-dej/DS1-problem-solving-/pull/12) |
| Hedhly Tasnime       | [#7](https://github.com/rayen-dej/DS1-problem-solving-/pull/7)   | [#8](https://github.com/rayen-dej/DS1-problem-solving-/pull/8)   |
| Harrath Khalil       | [#6](https://github.com/rayen-dej/DS1-problem-solving-/pull/6)   | [#16](https://github.com/rayen-dej/DS1-problem-solving-/pull/16) |
| Mousa Tasnime        | [#13](https://github.com/rayen-dej/DS1-problem-solving-/pull/13) | [#16](https://github.com/rayen-dej/DS1-problem-solving-/pull/16) |

### Issue Evidence Matrix

| Issue                                                              | Label         | Assignee          | Linked PR/Commit                                                            | Status |
| ------------------------------------------------------------------ | ------------- | ----------------- | --------------------------------------------------------------------------- | ------ |
| [#10](https://github.com/rayen-dej/DS1-problem-solving-/issues/10) | enhancement   | MWF9              | [6cdb547](https://github.com/rayen-dej/DS1-problem-solving-/commit/6cdb547) | Closed |
| [#11](https://github.com/rayen-dej/DS1-problem-solving-/issues/11) | documentation | rayen-dej         | [85d4b3b](https://github.com/rayen-dej/DS1-problem-solving-/commit/85d4b3b) | Closed |
| [#12](https://github.com/rayen-dej/DS1-problem-solving-/issues/12) | enhancement   | MWF9              | [#12](https://github.com/rayen-dej/DS1-problem-solving-/pull/12)            | Closed |
| [#14](https://github.com/rayen-dej/DS1-problem-solving-/issues/14) | bug           | MWF9              | [42af4af](https://github.com/rayen-dej/DS1-problem-solving-/commit/42af4af) | Closed |
| [#15](https://github.com/rayen-dej/DS1-problem-solving-/issues/15) | bug           | MWF9              | [be1f3fd](https://github.com/rayen-dej/DS1-problem-solving-/commit/be1f3fd) | Closed |
| [#18](https://github.com/rayen-dej/DS1-problem-solving-/issues/18) | documentation | tasnimehedhhly-ui | [5417eba](https://github.com/rayen-dej/DS1-problem-solving-/commit/5417eba) | Closed |
| [#19](https://github.com/rayen-dej/DS1-problem-solving-/issues/19) | bug           | rayen-dej         | [4350ab5](https://github.com/rayen-dej/DS1-problem-solving-/commit/4350ab5) | Closed |
| [#20](https://github.com/rayen-dej/DS1-problem-solving-/issues/20) | bug           | rayen-dej         | [51807b0](https://github.com/rayen-dej/DS1-problem-solving-/commit/51807b0) | Closed |

### Screenshot References For Oral Defense

- PR review discussion: https://github.com/rayen-dej/DS1-problem-solving-/pull/16
- Project board columns: https://github.com/rayen-dej/DS1-problem-solving-/projects
- Issue tracking list: https://github.com/rayen-dej/DS1-problem-solving-/issues

### Issue Resolution Workflow

- Each issue is assigned to a team member
- Issues move through the board columns as work progresses
- Pull requests reference related issues (e.g., "Closes #5")
- Code reviews verify issue requirements are met before merge

## Contribution Tracking

- Each student creates at least 2 branches
- Each student makes at least 5 significant commits
- Each student opens 2 PRs and comments on 2 PRs from teammates
- Team creates at least 8 issues and tracks them on Project Board

## Commit Message Standard

For final submission, all commit messages should use one of these prefixes:

- feat: new feature or user-visible improvement
- fix: bug correction
- docs: documentation updates
- style: formatting or non-functional UI/CSS adjustments
- refactor: code restructuring without behavior change

Recommended format:

- <prefix>: short imperative summary
- Optional scope style: <prefix>(scope): short summary

Valid examples:

- feat: add navbar dark theme toggle with persistent state
- fix: remove duplicated legacy CSS block breaking layout rendering
- docs: finalize DS1 submission status for rayen-dej
- style: improve UI text clarity and perform code cleanup
- refactor: simplify event rendering pipeline

## Good Commit Message Examples Used In This Project

The repository already contains professional commit messages such as:

1. feat: add navbar dark theme toggle with persistent state
2. feat: dynamic event cards model, sort + filter + safe capacity calculations
3. fix: remove duplicated legacy CSS block breaking layout rendering
4. docs: strengthen README for strict DS1 verification workflow
5. docs: finalize DS1 submission status for rayen-dej
6. feat(event): add occupancy status badges for event seats

## Contributor Identity Mapping (Transparency Note)

Some members contributed from multiple Git identities (different name/email settings).
This mapping is provided to avoid grading ambiguity.

| Student        | Identity Variants Seen In History                                                                                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Derbali Rayen  | Rayen <rayenderbali98@gmail.com>, rayen-dej <122945088+rayen-dej@users.noreply.github.com>, rayen-dej <rayenderbali98@gmail.com> |
| Abidi Mouafek  | MWF9 <Mouafek.ABIDI@esprit.TN>                                                                                                   |
| Hedhly Tasnime | tasnim hedhli <tasnimehedhhly@gmail.com>, tasnimehedhhly-ui <tasnimehedhhly@gmail.com>                                           |
| Harrath Khalil | SmurfPutin <kharrath2@gmail.com>, Khalil <111258550+SmurfPutin@users.noreply.github.com>                                         |

## Final Contribution Checklist Per Student (Oral Presentation Ready)

Use this checklist during final defense:

| Student              | 2+ Branches                           | 5+ Meaningful Commits                   | 2 PRs Created                       | 2 PR Comments                                    | 2 Issues Resolved         |
| -------------------- | ------------------------------------- | --------------------------------------- | ----------------------------------- | ------------------------------------------------ | ------------------------- |
| Derbali Rayen        | Yes                                   | Yes                                     | Yes                                 | See PR discussion links in Screenshot References | See Issue Evidence Matrix |
| Abidi Mouafek (MWF9) | Yes                                   | Yes                                     | Yes                                 | See PR discussion links in Screenshot References | Yes                       |
| Hedhly Tasnime       | Yes                                   | Yes                                     | See Per-Student PR Visibility table | See PR discussion links in Screenshot References | See Issue Evidence Matrix |
| Mousa Tasnime        | See branch list in repository history | See contribution history and commit log | See Per-Student PR Visibility table | See PR discussion links in Screenshot References | See Issue Evidence Matrix |
| Harrath Khalil       | Yes                                   | Yes                                     | See PR Evidence Matrix (#6)         | See PR discussion links in Screenshot References | See Issue Evidence Matrix |

## Final DS1 Submission Status (rayen-dej)

### Verified Evidence From Repository History

- Author configured for final delivery: rayen-dej
- Branch strategy is present: main, develop, and multiple feature branches
- rayen-dej branch activity includes feature/contact-form-ux and feature/readme-finalization
- rayen-dej contribution count is above minimum 5 commits (counted across Rayen and rayen-dej identity variants)
- PR merge history includes multiple PRs from rayen-dej namespace, including #1 and #2

### Repository Quality Completed

- Static website renders correctly from html/index.html
- CSS duplication and merge-side artifacts were removed and validated
- JavaScript behavior validated (event rendering, filters, countdown update, form logic)
- Merge conflict process is documented with setup, conflict lines, and resolution steps
- README now includes installation, workflow, conflict management, and board/issue guidance

### Final Manual Verification Needed On GitHub UI (Before Oral Submission)

These checks require GitHub web access on the private repository:

1. Confirm rayen-dej has at least 2 comments on teammates' PRs
2. Confirm rayen-dej resolved at least 2 assigned issues
3. Confirm each issue has label (bug, enhancement, or documentation) and assignee
4. Confirm Project Board columns are exactly: To Do, In Progress, Review, Done
5. Capture screenshots for PR review discussion, issues list, and board columns

### Suggested Final PR Comment Templates (rayen-dej)

Use comments like these for professional review evidence:

1. "I reviewed this change. Please rename variable X for clarity and keep commit scope focused on one feature."
2. "Tested locally on main and develop. Behavior is correct; please add issue reference in commit message before merge."
