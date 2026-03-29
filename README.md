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

## Run Instructions
1. Open html/index.html in a browser.
2. No server is required (static website).

## Git Workflow Used
- Main branch: main
- Integration branch: develop
- Feature branches: feature/*
- Pull Requests are used to merge into develop

## Example Git Commands Used
- git clone <repo-url>
- git checkout -b feature/home-navbar
- git add .
- git commit -m "feat: add responsive navbar"
- git push -u origin feature/home-navbar
- git pull origin develop
- git merge develop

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

**Board URL**: [DS1-problem-solving- Project Board](https://github.com/orgs/github/projects)

**Board Columns**:
1. **To Do** - New tasks, requirements, and future enhancements
2. **In Progress** - Tasks currently being worked on by team members
3. **Review** - Completed tasks waiting for code review or approval
4. **Done** - Completed, reviewed, and merged tasks

### Issues Created (8+ Required)
The team has created the following issues to track work and requirements:

1. **Issue #1**: Homepage layout structure
2. **Issue #2**: Dark theme toggle implementation
3. **Issue #3**: Event card component design
4. **Issue #4**: Filter and search functionality
5. **Issue #5**: Contact form validation
6. **Issue #6**: Responsive design for mobile
7. **Issue #7**: Git workflow documentation
8. **Issue #8**: Performance optimization
9. **Issue #9**: Countdown timezone consistency
10. **Issue #10**: Event data safety (innerHTML handling)
11. **Issue #11**: Project board and documentation

### Issue Resolution Workflow
- Each issue is assigned to a team member
- Issues move through the board columns as work progresses
- Pull requests reference related issues (e.g., "Closes #5")
- Code reviews verify issue requirements are met before merge

## Contribution Tracking
- Each student creates at least 2 branches
- Each student makes at least 5 significant commits
- Each student opens 2 PRs and comments on 2 PRs from teammates
- Team creates at least 8 issues and tracks them on Project Board (✓ 11 issues created)
