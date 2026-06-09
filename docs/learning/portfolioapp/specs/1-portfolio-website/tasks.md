---

description: "Task list for portfolio website implementation"
---

# Tasks: Portfolio Website

**Input**: Design documents from `/specs/1-portfolio-website/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Tests**: Tests are not explicitly requested in the feature specification, so they will not be included in this task list.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `src/app/` for Next.js pages, `src/components/` for reusable components, `public/` for static assets
- Paths shown below assume Next.js project structure - adjust based on plan.md structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Verify Next.js project exists with required dependencies
- [X] T002 [P] Install Framer Motion if not already installed: `npm install framer-motion`
- [X] T003 [P] Install React Icons if not already installed: `npm install react-icons`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Configure Tailwind CSS for dark mode with class strategy in tailwind.config.js
- [X] T005 [P] Update globals.css to support dark mode and portfolio styling requirements
- [X] T006 [P] Create base layout in src/app/layout.tsx with dark mode support
- [X] T007 Create shared Navbar component in src/components/Navbar.jsx with fixed positioning and mobile hamburger
- [X] T008 Create shared Footer component in src/components/Footer.jsx with copyright and social links
- [X] T009 Create ThemeToggle component in src/components/ThemeToggle.jsx with localStorage persistence
- [X] T010 Create reusable AnimatedSection component in src/components/AnimatedSection.jsx using Framer Motion

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Portfolio Navigation (Priority: P1) 🎯 MVP

**Goal**: Implement the fixed navigation bar with logo "MS", links to all main sections, hamburger menu for mobile, and smooth scrolling transitions

**Independent Test**: Can successfully navigate between Home, About, Skills, Projects, and Contact pages using the fixed navigation bar

### Implementation for User Story 1

- [X] T011 [P] [US1] Update Navbar.jsx to include all required navigation links (Home/About/Skills/Projects/Contact)
- [X] T012 [P] [US1] Implement hamburger menu functionality for mobile in Navbar.jsx
- [X] T013 [P] [US1] Add smooth scrolling functionality to navigation links
- [X] T014 [US1] Add logo "MS" to Navbar.jsx
- [X] T015 [US1] Integrate ThemeToggle.jsx into Navbar.jsx
- [X] T016 [US1] Test navigation functionality across different screen sizes

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - View Professional Profile (Priority: P1)

**Goal**: Create the Home page with hero section containing name, tagline, rounded profile photo placeholder, and fade-in animation

**Independent Test**: Can view the hero section with name, tagline, and profile photo with fade-in animation

### Implementation for User Story 2

- [X] T017 [P] [US2] Create HeroSection component in src/components/HeroSection.jsx
- [X] T018 [US2] Implement hero section with "Muzammil Shah - AI Engineer" heading
- [X] T019 [US2] Add tagline "Building Intelligent Solutions with 6+ Years in AI & IT" to HeroSection
- [X] T020 [US2] Add rounded profile photo placeholder to HeroSection with bg-gray-300 class
- [X] T021 [US2] Add fade-in animation to HeroSection using Framer Motion
- [X] T022 [US2] Integrate HeroSection into src/app/page.tsx
- [X] T023 [US2] Style HeroSection with Tailwind to match UI requirements (soft light background)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Explore Projects & Skills (Priority: P2)

**Goal**: Create Skills section with animated badges and Projects section with interactive cards

**Independent Test**: Can view the Skills section with animated badges and the Projects section with interactive cards

### Implementation for User Story 3

- [X] T024 [P] [US3] Create SkillBadge component in src/components/SkillBadge.jsx with hover animations
- [X] T025 [US3] Create Skills page in src/app/skills/page.tsx with grid of skill badges
- [X] T026 [P] [US3] Create ProjectCard component in src/components/ProjectCard.jsx with flip/zoom animations
- [X] T027 [US3] Create Projects page in src/app/projects/page.tsx with project cards
- [X] T028 [P] [US3] Implement "View Project" buttons linking to GitHub in ProjectCard
- [X] T029 [US3] Add sample project data to Projects page
- [X] T030 [US3] Add sample skills data to Skills page
- [X] T031 [US3] Style components with Tailwind to match UI requirements (white cards with shadows)

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: User Story 4 - Contact Muzammil (Priority: P2)

**Goal**: Create Contact page with form placeholders and social media links

**Independent Test**: Can access the contact form and view contact information with proper animations

### Implementation for User Story 4

- [X] T032 [P] [US4] Create ContactForm component in src/components/ContactForm.jsx with name, email, message fields
- [X] T033 [US4] Add social media icons with links to Contact page
- [X] T034 [US4] Create Contact page in src/app/contact/page.tsx
- [X] T035 [US4] Add subtle fade-up animation to ContactForm using Framer Motion
- [X] T036 [US4] Add icons for Email, LinkedIn, and GitHub to Contact page
- [X] T037 [US4] Style ContactForm with Tailwind to match UI requirements
- [X] T038 [US4] Add submit button with animation to ContactForm

**Checkpoint**: All user stories should now be independently functional

---

## Phase 7: User Story 5 - Theme Customization (Priority: P3)

**Goal**: Implement dark/light theme toggle with localStorage persistence

**Independent Test**: Can toggle between light and dark themes using the theme switcher icon

### Implementation for User Story 5

- [X] T039 [US5] Verify ThemeToggle component properly persists preference to localStorage
- [X] T040 [US5] Ensure all pages properly apply dark/light theme classes
- [X] T041 [US5] Test theme persistence across page navigation and browser refresh
- [X] T042 [US5] Verify all UI elements render correctly in both themes
- [X] T043 [US5] Test theme toggle functionality on mobile devices

**Checkpoint**: All user stories should now be independently functional

---

## Phase 8: User Story 6 - About Page Implementation (Priority: P2)

**Goal**: Create About page with bio paragraph about Muzammil's expertise

**Independent Test**: Can view the About page with the specified bio content

### Implementation for User Story 6

- [X] T044 [US6] Create About page in src/app/about/page.tsx
- [X] T045 [US6] Add bio paragraph: "Experienced AI Engineer specializing in ML, Agentic AI, and custom software. Skilled in Next.js, Python, TensorFlow."
- [X] T046 [US6] Style About page with Tailwind to match overall design
- [X] T047 [US6] Add appropriate animations to About page content
- [X] T048 [US6] Ensure About page includes Navbar and Footer components

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T049 [P] Update metadata in layout.tsx for SEO
- [X] T050 [P] Add proper ARIA attributes for accessibility
- [X] T051 [P] Optimize animations for performance
- [X] T052 [P] Implement responsive design for all components
- [X] T053 [P] Add loading states and error handling where needed
- [X] T054 [P] Verify all links work correctly
- [X] T055 [P] Run quickstart.md validation checklist
- [X] T056 [P] Final cross-browser testing
- [X] T057 [P] Performance optimization and bundle size check

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 5 (P3)**: Can start after Foundational (Phase 2) - Depends on ThemeToggle component
- **User Story 6 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within Each User Story

- Components before pages
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Components within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Implementation Strategy

### MVP First (User Stories 1 and 2 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Navigation)
4. Complete Phase 4: User Story 2 (Home/Hero Section)
5. **STOP and VALIDATE**: Test navigation and hero section independently
6. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add US1 & US2 → Test independently → Deploy/Demo (MVP!)
3. Add US3 → Test independently → Deploy/Demo
4. Add US4 → Test independently → Deploy/Demo
5. Add US5 → Test independently → Deploy/Demo
6. Add US6 → Test independently → Deploy/Demo
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Navigation)
   - Developer B: User Story 2 (Home/Hero)
   - Developer C: User Story 3 (Skills/Projects)
   - Developer D: User Story 4 (Contact)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All components should be responsive and follow the specified UI requirements