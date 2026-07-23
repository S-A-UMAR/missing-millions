# The Missing Millions – Product & Development Plan

## Table of Contents
1. [Executive Summary](#1-executive-summary)  
2. [Product Vision](#2-product-vision)  
3. [Problem Statement](#3-problem-statement)  
4. [Business Goals](#4-business-goals)  
5. [Success Metrics (KPIs)](#5-success-metrics-kpis)  
6. [Target Audience](#6-target-audience)  
7. [User Personas](#7-user-personas)  
8. [Market & Competitor Analysis](#8-market--competitor-analysis)  
9. [Value Proposition](#9-value-proposition)  
10. [Functional Requirements](#10-functional-requirements)  
11. [Non-Functional Requirements](#11-non-functional-requirements)  
12. [Product Requirements Document (PRD)](#12-product-requirements-document-prd)  
13. [Business Requirements Document (BRD)](#13-business-requirements-document-brd)  
14. [Functional Requirements Document (FRD)](#14-functional-requirements-document-frd)  
15. [Technical Requirements Document (TRD)](#15-technical-requirements-document-trd)  
16. [Scope Definition](#16-scope-definition)  
17. [MVP Definition](#17-mvp-definition)  
18. [Future Roadmap](#18-future-roadmap)  
19. [Assumptions](#19-assumptions)  
20. [Constraints](#20-constraints)  
21. [Risks & Mitigation](#21-risks--mitigation)  
22. [User Stories](#22-user-stories)  
23. [Acceptance Criteria](#23-acceptance-criteria)  
24. [Use Cases](#24-use-cases)  
25. [User Journey Maps](#25-user-journey-maps)  
26. [User Flows](#26-user-flows)  
27. [Information Architecture](#27-information-architecture)  
28. [Navigation Structure](#28-navigation-structure)  
29. [Sitemap](#29-sitemap)  
30. [Screen List](#30-screen-list)  
31. [Wireframe Descriptions](#31-wireframe-descriptions)  
32. [UI/UX Guidelines](#32-uiux-guidelines)  
33. [Design System Specification](#33-design-system-specification)  
34. [Accessibility Requirements](#34-accessibility-requirements)  
35. [Responsive Design Requirements](#35-responsive-design-requirements)  
36. [Database Design (ERD)](#36-database-design-erd)  
37. [Data Models](#37-data-models)  
38. [Django Models](#38-django-models)  
39. [DRF Serializer Design](#39-drf-serializer-design)  
40. [API Specification](#40-api-specification)  
41. [Authentication Strategy](#41-authentication-strategy)  
42. [Security Requirements](#42-security-requirements)  
43. [Business Rules](#43-business-rules)  
44. [Validation Rules](#44-validation-rules)  
45. [Edge Cases](#45-edge-cases)  
46. [Error Handling](#46-error-handling)  
47. [Notifications](#47-notifications)  
48. [Third-Party Integrations](#48-third-party-integrations)  
49. [Django Backend Architecture](#49-django-backend-architecture)  
50. [React Native Frontend Architecture](#50-react-native-frontend-architecture)  
51. [Folder Structure (Backend)](#51-folder-structure-backend)  
52. [Folder Structure (Frontend)](#52-folder-structure-frontend)  
53. [State Management Strategy](#53-state-management-strategy)  
54. [Offline Synchronization Strategy](#54-offline-synchronization-strategy)  
55. [Performance Requirements](#55-performance-requirements)  
56. [Scalability Plan](#56-scalability-plan)  
57. [Analytics Strategy](#57-analytics-strategy)  
58. [Logging & Monitoring](#58-logging--monitoring)  
59. [Testing Strategy](#59-testing-strategy)  
60. [QA Checklist](#60-qa-checklist)  
61. [Deployment Strategy](#61-deployment-strategy)  
62. [CI/CD Recommendations](#62-ci-cd-recommendations)  
63. [Maintenance Plan](#63-maintenance-plan)  
64. [Product Backlog](#64-product-backlog)  
65. [Development Phases](#65-development-phases)  
66. [Sprint Breakdown](#66-sprint-breakdown)  
67. [Task Breakdown by Feature](#67-task-breakdown-by-feature)  
68. [Developer Handoff Checklist](#68-developer-handoff-checklist)  
69. [Definition of Done](#69-definition-of-done)  
70. [Final Project Summary](#70-final-project-summary)  

## 1. Executive Summary  
**The Missing Millions** is a **mobile social-deduction game** emphasizing **offline-first** play. It blends **narrative mystery** with group strategy: players assume hidden roles (e.g. Thief, Detective, Witness, Innocent) around a crime story, discuss clues, perform secret actions, vote, and view a “truth replay” of events. The MVP targets Android and iOS using **React Native (TypeScript)** for the frontend and a future **Django/DRF (Python)** backend for online features. Initially, all logic and data reside on-device: player names, roles, story templates, and game state are stored in **SQLite** (via a React Native module) and **MMKV/AsyncStorage** for key-value data. This ensures the app “will work offline without any extra effort, since the entire datastore will be contained in the app’s sandbox directory”. Future phases will layer in optional online multiplayer, user accounts, cloud saves, story-pack downloads, and analytics via a Django REST API.

Our architecture follows **Clean Architecture** and **SOLID principles**: game logic (story engine, clue generator, voting engine) is decoupled from UI, enabling easy extension. State is managed by **Zustand**, a fast, minimal React state library. Using this tech stack allows a robust MVP with native-like performance and paves the way for cloud-sync later.

This document consolidates product, design, and technical requirements (1–70) into a single plan. It is intended to guide developers, designers, and testers through the entire project, from vision and game mechanics to detailed UI specs, APIs, DB design, and release planning.

## 2. Product Vision  
The Missing Millions delivers a **portable mystery experience**. Any group can play **anywhere** (traveling, camping, at home) without internet. By combining **story-driven puzzles** with social play, it offers replayable intrigue like Clue or Mafia but in an accessible mobile format. Unique narrative scenarios (e.g., family dinner theft, haunted museum, detective noir) and dynamic clues ensure each round feels fresh. The vision is to make solving whodunit-style mysteries **fun, engaging, and brain-teasing**, fostering both casual social moments and deep strategy for core gamers.   

## 3. Problem Statement  
Existing social-deduction games (e.g. *Among Us*, *Town of Salem*) largely require online connectivity and multiple devices. *Among Us* is “an online multiplayer social deduction game” released for mobile and PC. It became hugely popular (500+ million players worldwide) but depends on internet and hosts. There is a gap for players who want similar gameplay **fully offline**, playable on a single device in pass-and-play mode. The Missing Millions solves this by providing an **offline adventure** with rich story content and gameplay. This satisfies players in low-connectivity settings (travel, classrooms, social gatherings) and those who simply prefer an offline experience.  

## 4. Business Goals  
- **Engagement & Retention:** Create a game that keeps players returning by offering varied stories, escalating difficulty, and social replayability. Aim for a *Day-7 retention* of 30%+.  
- **Market Share:** Capture interest of social/deduction game fans (a market demonstrated by *Among Us*’s viral success). Target millions of downloads in 12 months.  
- **Offline Differentiation:** Position the game as the premier **offline social-deduction app**—a key selling point in marketing.  
- **Monetization Paths:** Later add in-app purchases or ads through new story packs and cosmetic rewards, aiming for sustainable revenue. Ensure free players enjoy complete gameplay offline.  
- **Platform Reach:** Launch on both major app stores (Android, iOS) to maximize audience.  
- **Quality & Scale:** Build a scalable codebase to support thousands of users and multiple languages.  

## 5. Success Metrics (KPIs)  
- **Daily Active Users (DAU):** Track DAU/MAU for viral growth.  
- **Session Length:** Aim average session ≥20 minutes (typical game lasts ~15 minutes).  
- **Retention Rates:** Target ≥30% day-7 retention, ≥20% day-30.  
- **Play Count per Install:** Average number of games played per user to measure replay value.  
- **Ratings & Reviews:** Maintain ≥4.0 star rating on app stores.  
- **Crash-Free Users:** ≥98% crash-free rate in analytics.  
- **Conversion/Purchase Rate:** If monetizing, track % of active users making purchases.  
- **Story Completion Rate:** % of games played to completion (measure player flow).  

## 6. Target Audience  
- **Casual Party Gamers:** Ages 15–35, enjoys group puzzle/board games (Mafia, Werewolf, Clue) and mobile play.  
- **Students & Families:** Looking for collaborative games in low-connectivity settings (classrooms, travel).  
- **Puzzle & Mystery Fans:** Loves narrative mysteries and logic challenges.  
- **Mobile Gamers:** Prefers games playable anywhere (e.g. commutes, offline).  

*Among Us*’s success (500M players) indicates social deduction has broad appeal. We aim at a similar demographic but emphasize the offline single-device scenario, appealing also to audiences unable or unwilling to play online.  

## 7. User Personas  
- **Detective Dana (20’s, college student):** Enjoys mystery novels and murder-mystery party games. Wants a game to play with friends on weekends. Seeks a deeper narrative than typical quick indie games. Prefers offline so gaming doesn’t depend on Wi-Fi.  
- **Family Gamer Raj (40’s, parent of teens):** Looking for a fun family game for road trips. Loves puzzle-solving and wants a screen to pass around. Appreciates simple rules and voice narration so everyone can play without reading.  
- **Strategy Sam (30’s, office worker):** Competitive at social games, loves being the mastermind. Plays on lunch breaks. Wants different difficulty modes and an “expert” challenge. Values clear UI and analytics on performance.  

## 8. Market & Competitor Analysis  
- **Among Us (InnerSloth):** A top mobile social-deduction game with cross-platform online play. *Among Us* peaked at ~388k concurrent players on Steam and reached 500M players globally. Its gameplay (inspired by Mafia/Werewolf) is acclaimed for simplicity and social fun. However, it requires internet/multiplayer. The Missing Millions targets the same audience but emphasizes **offline single-device play with structured stories**, filling a market gap. *Among Us* competitors (Fall Guys, Town of Salem, Secret Hitler) highlight demand for hidden-role games.  
- **Town of Salem (BlankMediaGames):** A browser/PC social game with mafia/Werewolf roles, text-based. Niche, not mobile-centric.  
- **Secret Hitler (Rabbit & Lion, board game):** Popular in party game circles, involves secret roles and policy voting. Usually physical or app-based.  
- **Clue (Hasbro digital):** Detective board game, but less focus on multiplayer deception.  
- **Offline Adventure/Puzzle Games:** Titles like *The Room* series (offline puzzles) and *Detective* apps show appetite for narrative puzzles. However, none combine **social deduction** with narrative on mobile offline.  

The Missing Millions’ value: **story-driven mystery plus social deduction**, playable offline. This combination is novel in mobile space. No direct mobile game offers this exact mix (others are either solo puzzle or require online). We position this as a unique fusion, learning from competitors’ UI/UX and social elements, but differentiating on narrative content and offline reliability.

## 9. Value Proposition  
- **Play Anywhere, Anytime:** No Wi-Fi? No problem. Once downloaded, everything is local. This is critical for on-the-go play or regions with poor connectivity.  
- **Immersive Narratives:** Unlike bare-bones deduction games, this offers **plot-driven scenarios** (with audio narration and vivid descriptions) to make each game memorable.  
- **Multiplayer Engagement:** Encourages face-to-face interaction and fun social banter, turning any gathering into a game night.  
- **Repeatability:** Multiple story settings, dynamic clues, and random roles ensure different experiences each play.  
- **Lightweight & Accessible:** Designed for casual gamers with easy UI, while also engaging for puzzle lovers with layered clues and strategy.  

By combining offline availability with a rich story engine, The Missing Millions provides an engaging, dependable social gaming experience that stands out in the mobile market.

## 10. Functional Requirements  

1. **Game Setup & Lobby:**  
   - **Player Entry:** Screen to input 4–12 player names (nickname entry). Allow edit/remove players. (FR1)  
   - **Game Settings:** Select number of rounds, discussion timer length, or simple/complex mode (advanced roles on/off). Save these preferences.  
   - **Local Storage:** Persist player names, last-used settings between sessions via AsyncStorage/MMKV.  

2. **Role Assignment:**  
   - **Random Roles:** Exactly one Thief, one Detective (if ≥5 players), one Witness (if ≥6), rest Innocents each round.  Roles are secret and communicated via device screen per player. (FR2)  
   - **Role Screen:** Each player taps to view their role privately (with an option to show text and audio).  

3. **Story & Clue Engine:**  
   - **Story Templates:** Database of scenarios (e.g., Office Heist, Haunted Mansion) with structured events and clues.  (FR3)  
   - **Clue Generation:** Based on scenario and possible player actions, reveal clues at timed intervals.  Clues might depend on locations (if applicable). (FR4)  
   - **Narration:** Present clues/story as text and optional voice clips. Include images for ambience.  

4. **Discussion Phase:**  
   - **Timer:** After clues, start a countdown timer. Players discuss aloud. Show countdown visually/audibly. (FR5)  
   - **Mute/Stop Option:** Ability to pause/skip (for interruptions).  

5. **Secret Actions:**  
   - **Thief Action:** Provide an interface for the Thief to perform a secret act (e.g. “Steal item”, “Plant evidence”, “Recruit informant”). Each action can influence later clues or win conditions. (FR6)  
   - **Other Roles:** Certain roles (Detective, Witness) get private choices (e.g. accuse someone secretly) via their screens. Innocents have no action.  

6. **Voting Phase:**  
   - **Vote UI:** List all players; each taps to secretly vote for a suspect. Show only on the current voter’s screen. (FR7)  
   - **Vote Counting:** After all votes or time limit, tally votes automatically.  

7. **Outcome & Reveal:**  
   - **Results Display:** Show who got voted out (if any) and whether they were the Thief. Announce round winner (Innocents/Detective or Thief). (FR8)  
   - **Truth Replay:** Narrate a brief “reenactment” of what really happened, highlighting clues and actions that implicated the Thief. Use the collected data (actions, clues) to tailor this recap. This provides narrative closure. (FR9)  

8. **Scoring & State:**  
   - **Scoreboard:** After each round, update player scores (e.g., points for correct votes, Survival for Thief). Display cumulative scores. (FR10)  
   - **Persistence:** Maintain scores across rounds in the session. Optionally save high scores or stats locally.  

9. **Navigation & Control:**  
   - **Pass-and-Play Flow:** The app clearly indicates when to hand the device to the next player (e.g., “Pass to next player”). May obscure screen or require a tap to continue for privacy.  
   - **End Game:** After all rounds, show final leaderboard and award fun titles (e.g. “Master Detective”). Option to restart or quit.  

10. **Settings & Helpers:**  
   - **Audio:** Option to mute narrator/music.  
   - **Help/Rules:** In-app tutorial or rule summary.  
   - **Debug/Skip:** (For testing) ability to skip to next phase or view logs (hidden from normal user).  

Each feature is backed by user stories (see Section 22) and will be implemented in the client with corresponding responsibilities:
- **Frontend:** Render screens, animations (timers, transitions), gather input.  
- **Local Logic:** Role randomization, clue timing, vote tallying.  
- **Data:** Use SQLite/JSON to store story templates, and MMKV/AsyncStorage for small settings.  

## 11. Non-Functional Requirements  

- **Offline-First:** Full functionality without internet. The app must not crash or lose data when offline. Data sync with server (Phase 2) must be transparent when online.  
- **Performance & Responsiveness:** UI and animations must run smoothly (60fps) on mid-range devices. App launch under 2 seconds. Use optimized graphics and avoid blocking the JS thread.  
- **Device Orientation:** Locked to portrait mode (9:16) for consistency and social play.  
- **Accessibility:** High contrast text, resizable fonts, and screen-reader labels. Audio narration supports hearing-impaired via captions. UI elements comply with accessibility guidelines.  
- **Scalability (Content):** Story templates, roles, and clues should be data-driven for easy expansion. Implement a plugin-like system for new story packs.  
- **Localization Ready:** All text externalized (e.g., using i18n libraries). Initially English, but architecture allows adding languages.  
- **Security/Privacy:** Collect **no personal data**. Only minimal permissions (Storage for saving data). Obfuscate app logic to deter cheating (e.g., name of Thief not easily extractable).  
- **Privacy Compliance:** As offline, no user tracking. In future online mode, secure user data (GDPR-friendly).  
- **Maintainability:** Follow Clean Architecture; code modular and well-documented.  
- **Technical Debt:** Minimize hacks. Use TypeScript for type safety. Code reviews and testing to prevent regression.  

## 12. Product Requirements Document (PRD)  
**Primary Features (MVP):** Player setup, role assignment, story/clue system, discussion timer, secret actions, voting, outcome reveal, scoring, and offline persistence.  
**UX Expectations:** The game flow must be intuitive even for first-time users: e.g., guidance on passing device, clear icons/labels, and consistent navigation.  
**Platform:** Mobile (iOS + Android), built with React Native for cross-platform efficiency.  
**Offline Requirement:** Guaranteed operation without network. All game data and logic local (see TRD).  
**Update & Expansion:** System in place to add new story scenarios as downloadable (future).  

(See also BRD below for higher-level business context, and TRD for detailed tech specs.)

## 13. Business Requirements Document (BRD)  
- **Offline Capability:** Must function 100% offline. This is a key differentiator and user requirement.  
- **Engaging Gameplay:** Must appeal to party groups (market need) and provide replay value through variety.  
- **Child-Friendly Content:** Narrative violence is implicit but must be age-appropriate (no gore). Complies with app store guidelines.  
- **Cost Efficiency:** Leverage cross-platform tech (React Native) to reduce development cost. Use free/open-source libraries where possible.  
- **Extensibility:** Architecture must allow future features (multiplayer, DLC packs) to drive long-term engagement.  
- **Data Security:** Since no online storage in MVP, data breaches are minimal risk. However, any future online components must use secure authentication and data handling.  
- **Quality Assurance:** Must pass app store reviews (performance, stability, privacy).  

## 14. Functional Requirements Document (FRD)  
1. **FR1 – Lobby Input:** Allow input of 4–12 player names before starting a game. Validate uniqueness. (See User Story US1)  
2. **FR2 – Role Logic:** Assign roles randomly each round. If 4–5 players: 1 Thief, 1 Detective, rest Innocents. If ≥6: add 1 Witness role. Always exactly one Thief. (US2)  
3. **FR3 – Story Selection:** Random or user-chosen scenario per game. At least 3 distinct templates in MVP. (US3)  
4. **FR4 – Clue Timing:** Reveal clues in sequence based on a timeline for each scenario. (US4)  
5. **FR5 – Discussion Timer:** After clues, a visible countdown allows group discussion. Users can see remaining time. (US5)  
6. **FR6 – Secret Action:** Provide a private screen for roles (Thief, Detective, Witness) to make a choice. Only the relevant player sees it. (US6)  
7. **FR7 – Voting Interface:** Each player votes once by selecting a suspect’s name/icon. Votes are hidden until all votes cast. (US7)  
8. **FR8 – Outcome Display:** After voting, show eliminated player and resolution (caught Thief or failed). Automatically move to next phase. (US8)  
9. **FR9 – Truth Replay:** Play a narrative slide-by-slide recap (with voice) showing the actual events (based on clues and actions). (US9)  
10. **FR10 – Scoring:** Calculate points: e.g., Innocents get a point for correct vote, Thief gets points for surviving, Detective gets points for certain actions. Display updated scores. (US10)  

Each FR corresponds to one or more User Stories (Section 22) and will be implemented with frontend screens/components, state updates, and local storage as needed.

## 15. Technical Requirements Document (TRD)  
- **Platform:** React Native (TypeScript). This supports Android and iOS from one codebase, and integrates well with native storage (SQLite) and navigation libraries.  
- **Local Database:** Use **SQLite** for structured data (game rules, story templates, persistent stats) via [react-native-sqlite-storage](https://github.com/andpor/react-native-sqlite-storage). SQLite is “fast, rock solid, and has been battle tested for years”. For simple key-value needs (settings, current session), use [MMKV](https://github.com/mrousavy/react-native-mmkv) (preferred) or AsyncStorage. Benchmarks show MMKV vastly outperforms AsyncStorage (read up to 80% faster, write up to 500% faster), improving save/load latency.  
- **State Management:** Implement **Zustand** for global app state (players, game state, UI flags). Zustand is a lightweight state library with a hook-based API, offering simplicity and performance. It avoids the boilerplate of Redux and merges state updates by default. Persist critical slices (e.g., game session data) to AsyncStorage/MMKV to survive app restarts.  
- **Navigation:** Use **React Navigation** (stack navigators) to handle screens (Home, Lobby, Game flow, Results). Ensure navigation state reflects pass-and-play sequence.  
- **Game Engine (Frontend Logic):** All game mechanics (role assignment, timing, clue logic, scoring) coded in TypeScript classes/modules on client. Separate from UI to allow testing.  
- **Audio/Visual Assets:** Include pre-recorded narrations or use text-to-speech. Sound effects/music for ambiance. Use 2D graphics (PNG/SVG) optimized for multiple resolutions.  
- **Code Quality:** Strict TypeScript linting (ESLint) and formatting (Prettier) enforced. Follow SOLID principles and React Native best practices.  
- **Offline Mode:** No network calls or dependencies in MVP. Prepare stubs for future API. Design data layer to support later sync (e.g. repository pattern).  
- **Security (Offline):** Since offline, focus on preventing cheat access: e.g. do not store roles or votes in an easily viewable global state. Use React Native’s encrypted storage (MMKV has AES encryption option) if needed for secrecy.  
- **Authentication (Future):** For Phase 2 online, plan JWT-based auth using Django REST Framework’s SimpleJWT. Offline MVP will use a “Guest” mode (no credentials).  
- **Analytics (Future):** Hook points for event logging (e.g., round completed, win/lose). Initially local logs; later integrate analytics (e.g., Firebase, Amplitude).  
- **CI/CD:** Automate builds via GitHub Actions (see Section 62). For Android: actions/setup-java, install Node, `yarn install`, then `cd android && ./gradlew assembleRelease`. For iOS: setup Node, `pod install`, then `xcodebuild archive` steps.  
- **Testing Frameworks:** Use Jest (bundled) for unit tests of logic and components. For UI and integration tests, use Detox or Maestro (see Section 59).  
- **Build & Deployment:** Prepare native modules and signing: configure Android `keystore.properties`, iOS provisioning profiles. Follow React Native CLI build instructions. Use Fastlane scripts (optional) for store releases.  
- **Modularity:** Organize code into layers (e.g., services for data, stores for state, components for UI). This modularity allows swapping local storage for network calls in future.

## 16. Scope Definition  
- **In-Scope (MVP):** Single-device **pass-and-play** gameplay, 4–12 players, one core mode (“Classic Mystery”), essential roles (Thief, Detective, Witness, Innocents), ~3-5 story templates, timer-enabled discussion, offline persistence, basic scoring. English language.  
- **Out-of-Scope (MVP):** No online multiplayer, no user accounts, no chat/voice, no ads or in-app purchases. No cross-device sync. Limited to single “Mystery” mode. Voice narration is optional (text-only fallback).  
- **Phase 2 (Post-MVP):** Add online features (accounts, leaderboards, cloud sync), extra modes (co-op, speed mode), downloadable story packs (monetizable).  

## 17. MVP Definition  
The **Minimum Viable Product** includes:  
- Core gameplay loop implemented fully offline.  
- Working UI for all screens (setup, game, outcome).  
- At least 3 unique story scenarios.  
- Stable performance on target devices.  
- Automated tests for major logic flows.  

Focus on polishing one mode rather than multiple. Ensure user can complete the game flow and understand the rules. 

## 18. Future Roadmap  
- **Phase 1 (MVP):** Complete offline game. Launch with minimal but polished content.  
- **Phase 2 (Months 3–6):** Introduce optional online features: user accounts (email/username login), cloud save sync (using Django + REST), global leaderboards, and an online “host-a-game” mode.  
- **Phase 3 (6–12 months):** Expand content: new story packs (e.g. Sci-Fi, Fantasy, Holiday themes) sold in-app, additional roles (Detective upgrade, Double-Agent), achievements/collectibles. Integrate social sharing and analytics.  
- **Phase 4 (Beyond 1 year):** Explore live events or tournaments, cross-promotion partnerships, possible PC port.  

Each phase has its own PRDs and testing goals; the architecture laid now should accommodate these with minimal refactoring. 

## 19. Assumptions  
- Players are physically together sharing one device (pass-and-play), and they will respect taking turns privately.  
- Typical play sessions last up to 30 minutes; users will not want extremely long games initially.  
- Users have modern Android/iOS devices; we target API levels >= Android 9, iOS 13.  
- No initial localization beyond English.  
- Monetization (ads or IAP) is planned later; initial focus is product-market fit.  
- The chosen libraries (React Native, SQLite, Zustand, etc.) are stable and performant on target devices.  
- No unusual hardware (e.g. no camera needed) is required by the MVP.  
- Future online features (Phase 2) will use Django with Postgres (cloud-hosted), connected via a REST API. 

## 20. Constraints  
- **Platform:** Must use React Native for cross-platform efficiency, which constrains some native UI options.  
- **Device Resources:** Limit app size (<100MB ideally) and battery usage (animations and sound must be efficient).  
- **One-Threaded JS:** Heavy logic (clue generation, story parsing) must not block UI; use optimized algorithms or offload if necessary.  
- **SQLite Concurrency:** SQLite allows only one writer at a time; design around simple schema to avoid locks. (See [27] for SQLite caveats.)  
- **Time/Budget:** (Unspecified) but assume moderate: cannot spend months on custom engine or expensive licenses.  
- **No External Services:** MVP cannot rely on third-party servers (except analytics later). No mandatory hardware sensors.  
- **Accessibility Compliance:** Must adhere to standard guidelines (WCAG) for mobile.  

## 21. Risks & Mitigation  
- **Offline Cheating:** Players may peek at others’ roles or clues. *Mitigation:* Design UI to clearly prompt “Pass to next player” and blank-screen transitions. Sound/voice cues can hide info. Consider requiring a second confirmation tap to reveal sensitive info.  
- **Complexity of Story Engine:** Overly complex branching might introduce bugs. *Mitigation:* Keep story templates scripted and test each thoroughly. Use data-driven tables rather than ad-hoc code.  
- **Performance Issues:** Large SQLite reads or image loading may lag. *Mitigation:* Preload necessary data/assets; use efficient queries and image caching.  
- **User Confusion:** New players might not understand rules. *Mitigation:* Provide an interactive tutorial or guided first game. Use clear UI prompts and icons.  
- **Technical Debt:** Rushing could lead to unmaintainable code. *Mitigation:* Enforce code reviews and CI testing early. Use linters/formatters.  
- **Scope Creep:** Adding too many features at once can delay launch. *Mitigation:* Strictly adhere to MVP scope in initial sprints; defer extras to later phases.  
- **Platform Limitations:** Differences in iOS/Android handling. *Mitigation:* Test on both; use libraries known to work on both.  
- **Backend Integration:** Transitioning to online mode might introduce compatibility issues. *Mitigation:* Plan REST API contracts early, keep data models aligned.  

## 22. User Stories  
- **US1:** *As a user*, I want to enter and edit 4–12 player names, so that I can identify participants in the game.  
- **US2:** *As a player*, I want exactly one Thief and one Detective per round, so that the game is challenging and fair.  
- **US3:** *As a group*, we want a random mystery scenario each game (with an option to choose), so we get variety.  
- **US4:** *As players*, we want clues to appear sequentially on screen, so we can discuss each clue.  
- **US5:** *As a player*, I want a visible countdown timer during discussion, so everyone knows how much time is left.  
- **US6:** *As the Thief*, I want to perform a secret action without others knowing, to influence the outcome.  
- **US7:** *As a player*, I want to vote for the suspected Thief secretly, so others can’t see my choice.  
- **US8:** *As players*, we want to see the result (who was voted out and if the Thief was caught) immediately after voting.  
- **US9:** *As a group*, we want a final reveal that shows the true sequence of events (truth replay) so we understand what happened.  
- **US10:** *As a player*, I want to see/update scores after each round, to track who is winning.  

## 23. Acceptance Criteria  
- **AC1 (Lobby):** After entering player names and tapping “Start,” the game begins without errors, and those names appear in role screens. Cannot start if <4 players or duplicate names.  
- **AC2 (Role Assignment):** Each player’s private role screen shows exactly one Thief among the players. In 5-player games, exactly one Detective is also shown.  
- **AC3 (Story/Clues):** After roles, a scenario title and narrative text appear. Clues are shown on screen at the planned intervals (e.g., “After 1 min, Clue #1 appears”).  
- **AC4 (Discussion):** A timer counts down from the selected time (e.g., 120s) with >0 visual seconds, and the game only progresses when time expires or user taps “End Discussion.”  
- **AC5 (Secret Action):** The Thief’s secret action screen appears only for the Thief. Other players do not see this screen. The action choice is saved and reflected in outcome.  
- **AC6 (Voting):** Each player can select one name. After all votes, results match the count of taps. In case of tie, a defined rule applies (e.g., no elimination).  
- **AC7 (Outcome):** If the eliminated player is the Thief, show “Thief Caught” and award Innocents the win. Otherwise, show “Innocents Failed.” Correct narrative text and sounds play.  
- **AC8 (Truth Replay):** A sequence of screens (or one summary screen) displays key events (clues/actions) in order, consistent with gameplay (e.g., if Thief robbed money, show that in text).  
- **AC9 (Scoring):** Scores update correctly (e.g., +1 per correct vote) and the scoreboard UI reflects the new totals. Scores persist for subsequent rounds.  
- **AC10 (Stability):** The game continues smoothly across all screens without crashes. Data persists if the app is backgrounded briefly.  

## 24. Use Cases  
- **UC1: Game Setup:** Group launches the app → enters names on “Lobby” screen → taps “Next” → sets number of rounds and timer → starts game.  
- **UC2: Round Play:** For each player: passes device → tap “Show Role” → reads role (closes) → taps “Ready.” Once all ready, game shows story intro and clues in order.  
- **UC3: Discussion & Voting:** After final clue, discussion screen with timer appears → after time, game prompts players one-by-one to vote → results screen shows outcome.  
- **UC4: Repeat/End:** If rounds remain, either automatically continues or prompts user to continue. After last round, final scores screen with “Play Again” or “Exit.”  
- **UC5: Settings Access:** From Home, user accesses a Settings menu to change sound, view tutorial, or see credits.  

## 25. User Journey Maps  
*(Narrative example)*  
_Alice (Detective Dana)_ downloads the app on her phone. She and friends decide to play. Alice opens the app → enters all names → taps Start. Each person takes turns revealing their role. The scenario “Haunted Museum” begins, with spooky narration. Clues appear: footsteps, missing artifact. They discuss 2 minutes. Bob (the Thief) secretly chooses “Plant Evidence.” They each vote; Alice is accused but turns out innocent. The app narrates the truth: Bob, as Thief, stole the painting. Scores update. They play another round with a new story.  

## 26. User Flows  
```mermaid
flowchart LR
    Start([Start]) --> Setup[Input player names & game settings]
    Setup --> RoleReveal[Sequential Role Reveal to each player]
    RoleReveal --> StoryIntro[Display Story Title & Intro]
    StoryIntro --> ClueReveal[Clue 1 appears]
    ClueReveal --> Clue2[Clue 2 appears]
    Clue2 --> Discussion[Discussion Timer active]
    Discussion --> SecretAction{Is it Thief?}
    SecretAction -->|Yes| ThiefScreen[Thief selects action]
    SecretAction -->|No| SkipScreen[Other players see 'Waiting']
    ThiefScreen --> Voting[Voting Screen]
    SkipScreen --> Voting
    Voting --> Outcome[Show Outcome (caught/fail)]
    Outcome --> TruthReplay[Truth Replay narration]
    TruthReplay --> Scoreboard[Update & show scores]
    Scoreboard --> Decision{Rounds left?}
    Decision -->|Yes| ClueReveal
    Decision -->|No| End([Game Over - Show Final Scores])
```

This flowchart shows the main loop: Setup → Role Reveal → Story/Clues → Discussion → Secret Action → Voting → Outcome/Replay → Scoreboard → (next round or end).

## 27. Information Architecture  
- **Home:** Entry point with “New Game,” “Settings,” “Help,” “Credits.”  
- **Lobby/Setup:** Forms for player names and game options.  
- **Role Reveal:** Each player’s private screen showing their role.  
- **Story/Clue Screens:** Sequential screens for story background and clues.  
- **Discussion:** Timer screen.  
- **Action:** Secret action screen (for Thief/others).  
- **Voting:** Voting interface.  
- **Results:** Outcome and truth replay screens.  
- **Scoreboard:** Shows current scores, prompt to continue or exit.  
- **Settings:** Adjust audio, view tutorial/credits.  

Each screen is linked to the next in the game flow (see Navigation Structure).

## 28. Navigation Structure  
Use a **Stack Navigator** with these routes: 
- **Home** → **Lobby** → **Gameplay Flow (a sequence of screens)** → **Scoreboard**. 
At game end, user returns to Home or restarts. A tab or stack for Settings/Help is accessible from Home. All gameplay screens disallow the back button to prevent skipping steps.  

## 29. Sitemap  
```
Home
  ├─ New Game
  │    └─ Lobby/Setup
  │         └─ Role Reveal
  │              └─ Story Intro & Clues (multiple)
  │                   └─ Discussion Timer
  │                        └─ Secret Action
  │                             └─ Voting
  │                                  └─ Outcome/Truth Replay
  │                                       └─ Scoreboard
  ├─ Settings
  │    ├─ Audio Volume
  │    ├─ Language (future)
  │    └─ Tutorial/Help
  └─ Credits
```

## 30. Screen List  
1. **Splash Screen:** Logo, quick loading (2s) then auto-navigate to Home.  
2. **Home Screen:** Title “The Missing Millions”, buttons: *New Game*, *Settings*, *Help*, *Credits*.  
3. **Lobby/Setup Screen:** Text fields for player names (4–12), “Add/Remove Player” buttons. Timer and rounds selectors (e.g. dropdown or slider). *Start Game* button (disabled until ≥4 names).  
4. **Role Reveal Screen (per player):** Privacy overlay with “Pass to [Player Name]”, tap to reveal their Role (shows role name, icon, and role description). “Ready” button to proceed.  
5. **Story Intro Screen:** Shows scenario title and narrative text (with optional voice). Background image. “Begin” button.  
6. **Clue Screen:** Displays a single clue (text and optional image) each time. A “Next” button when ready (or auto-advance after voice). Could show clue number progress (e.g. *Clue 2 of 3*).  
7. **Discussion Timer Screen:** Large countdown timer, “Discuss” label, maybe a simple animation (e.g. blinking). Option to skip/stop.  
8. **Secret Action Screen (Thief or special role):** If current player is Thief/Detective/Witness, show action choices (buttons with icons). Others see a blank or “Waiting for Thief’s action” message.  
9. **Voting Screen:** Shows a list of player names with selectable buttons (each can select one). “Cast Vote” button (or auto when all cast).  
10. **Outcome Screen:** Displays result (“Player X was the Thief!” or “No one identified correctly!”) with graphics (e.g. confetti or dramatic).  
11. **Truth Replay Screen:** Text (and voice) narration of the round’s events, step-by-step (structured from data). Possibly multiple pages: e.g. “At 6:00pm, Bob took the money. …”.  
12. **Scoreboard Screen:** Table of players vs. scores, highlight current leader. Buttons: *Next Round* or *End Game*.  
13. **Settings/Tutorial/Credits Screens:** Static information screens, with “Back” navigation.

## 31. Wireframe Descriptions  
- **Home:** App logo at top; large “New Game” button center; smaller “Settings” and “Help” icons at bottom corners. Clean layout, bold title font.  
- **Lobby:** Column of text inputs (placeholders “Player 1”, etc.). A “+ Add Player” and “– Remove” beside fields. Dropdowns or steppers for rounds and timer. Start button at bottom.  
- **Role Reveal:** Full-screen card style: “Hi [Name]” → *Your role is:* [ROLE ICON & NAME]. Greyed-out next button with “Tap to continue”. After tap, screen blanks or indicates to pass device.  
- **Clue:** Full screen with stylized text. Title “Clue #1”. Paragraph describing clue. Maybe a thematic image behind. A “Next Clue” button fades in after voice.  
- **Discussion:** Screen with large numeric timer and some visual flair (pulsing circle). “Discuss now!” text. A disabled vote button to be enabled after timer.  
- **Action (Thief):** Grid of action icons with labels (“Steal”, “Plant Evidence”, “Recruit”). Buttons highlight on press. Others see “It’s [Name]’s turn” text.  
- **Voting:** List of names with a radio-button style selection. Only one selectable at a time. “Submit Vote” button disabled until selection.  
- **Outcome:** Centered message: “Thief Caught!” or “Thief Escaped!” with corresponding icon. Small scoreboard preview at bottom.  
- **Truth Replay:** Page style: bullet points or card flips describing events (“Bob stole the painting; Alice found a broken lock.”), with Next arrow.  
- **Scoreboard:** Two-column table (Name | Score). Highlight highest score. “Continue” and “Exit” buttons at bottom.  

**States:**  
- Loading states (brief) when transitioning between rounds. Show a spinner or “Loading next scene…”.  
- Empty states: e.g. if no players added, the Lobby screen shows a hint text “Add at least 4 players.”  
- Error states: validation error if duplicate names or invalid input (toast or inline text in Lobby). Should be rare due to controlled inputs.  

**Accessibility:**  
All buttons and fields have labels for screen readers. High-contrast color scheme. Support large-text mode (ensure layout still works).  

## 32. UI/UX Guidelines  
- **Clarity & Feedback:** Each action yields immediate feedback (button animations, sound). Transitions (fade/slide) indicate progress (e.g. fading to next clue).  
- **Visual Style:** Clean modern aesthetic – flat 2D icons, a unified color palette (e.g. warm / mystery tones). Use medium-large fonts.  
- **Audio/Visual Cues:** Use short animations (e.g. spotlight on guessed player, score increment flash). Provide sound effects for timer countdown, successful catch, etc.  
- **Touch Targets:** Buttons ≥44px, well-spaced.  
- **Consistent Icons:** Thief, Detective, Witness each have unique icons/colors (but not obvious to others). UI symbols (timer, vote) use standard metaphors.  
- **Navigation:** Progress indicators (e.g. “Round 1 of 3” in a corner). Back-navigation disabled during a round to enforce sequence, but allowed in Home/Settings.  
- **Help Text:** Tooltip or info icons for complex terms (e.g. special role description). A brief tutorial dialog on first launch explains main flow.  

## 33. Design System Specification  
- **Typography:** Sans-serif font (e.g. Roboto or SF Pro). Title ~32pt, subtitles ~24pt, body ~16-18pt. All text in logical sizes via style guide constants.  
- **Colors:** Base palette (e.g. deep blue/purple theme). High contrast for text. Distinct role colors (e.g. Red = Thief, Blue = Detective, Green = Witness) used only when role shown to that player.  
- **Spacing:** Consistent padding (16pt grid). Use React Native’s StyleSheet to maintain margins (horizontal and vertical rhythm).  
- **Components:** Reusable UI components (Buttons, Cards, Modals) with consistent styling. For example, a `<PrimaryButton>` with rounded corners and shadow.  
- **Icons:** Use a vector icon library (e.g. [react-native-vector-icons](https://github.com/oblador/react-native-vector-icons)) with custom story-related icons.  
- **Themes:** Light mode default (for easy viewing), with a possible dark mode toggle (future).  
- **Animations:** Keep them subtle (<0.5s) and interruptible (e.g., tap during fade to skip).  

## 34. Accessibility Requirements  
- **Screen Readers:** All interactive elements labeled (e.g. role names, buttons) via `accessibilityLabel`.  
- **Colors:** Sufficient contrast (WCAG AA) for text and UI elements. No sole reliance on color (icons + text).  
- **Fonts:** Support system font scaling. Layout should adapt (multi-line if needed).  
- **Touch:** All tap targets ≥ 44x44pt. No gestures requiring multi-finger.  
- **Audio:** Provide subtitles/captions for any voiced clues, or enable muting without losing essential info.  
- **Time Limits:** Offer ability to extend or disable timers for players with slower response times (in settings).  
- **Testing:** Verify with Accessibility Inspector / TalkBack and adjust.  

## 35. Responsive Design Requirements  
- **Mobile Focused:** Design specifically for smartphone portrait (iPhone 12/13 and typical Android 6–7” devices).  
- **Resolution/DPI:** Support from MDPI up to XXXHDPI images. Provide @1x, @2x, @3x assets for 2x and 3x screens.  
- **No Tablet/UI Scaling:** While tablet use is possible, target design for phone; tablet layout can be treated as simple scaling if used (no separate tablet UI required for MVP).  
- **Orientation:** Portrait only (lock orientation).  

## 36. Database Design (ERD)  
A simplified ER diagram (using mermaid) for core data models (for Phase 2 online and local planning):

```mermaid
erDiagram
    GameSession ||--o{ GamePlayer : has
    Player ||--o{ GamePlayer : belongs_to
    Role ||--o{ GamePlayer : has
    GameSession ||--o{ StoryTemplate : uses
    StoryTemplate ||--o{ Clue : provides
    Vote }o--|| GamePlayer : casts
    GamePlayer {
        integer id PK
        integer game_id FK
        integer player_id FK
        integer role_id FK
        integer score
    }
    GameSession {
        integer id PK
        datetime created_at
        integer current_round
    }
    Player {
        integer id PK
        string name
    }
    Role {
        integer id PK
        string name
        string description
    }
    StoryTemplate {
        integer id PK
        string title
        text description
    }
    Clue {
        integer id PK
        integer story_id FK
        string text
        integer order_in_story
    }
    Vote {
        integer id PK
        integer game_player_id FK
        integer suspect_player_id FK
    }
```

- **GameSession:** Each new game instance (online) or local session, tracks rounds.  
- **Player:** Unique profile for a person (in online mode) or session players.  
- **GamePlayer:** Joins Player and GameSession, assigns a Role per round and accumulates score.  
- **Role:** Thief, Detective, etc. Includes any role-specific rules.  
- **StoryTemplate:** Metadata for each scenario.  
- **Clue:** Clues tied to a story, in specific order.  
- **Vote:** Records each player’s vote in a round (one per GamePlayer).  

This design anticipates Phase 2; for the offline MVP, the data is instantiated in-app (SQLite tables with these fields or in-memory objects). 

## 37. Data Models  
Key front-end TypeScript models (interfaces/classes):  
```ts
interface Player { id: string; name: string; }
interface Role { id: string; name: string; description: string; }
interface StoryTemplate { id: string; title: string; description: string; clues: Clue[]; }
interface Clue { id: string; storyId: string; text: string; order: number; }
interface GameSession { 
  id: string; players: PlayerState[]; currentRound: number; 
}
interface PlayerState { player: Player; role: Role; score: number; action?: string; }
interface Vote { voterId: string; suspectId: string; }
```
These models define the shape of data in Zustand stores and API contracts.

## 38. Django Models  
For future online backend (Phase 2), example Django models:  
```python
class Player(models.Model):
    name = models.CharField(max_length=100, unique=True)

class Role(models.Model):
    name = models.CharField(max_length=50, unique=True)
    description = models.TextField()

class StoryTemplate(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    # Possibly file fields for images/audio

class Clue(models.Model):
    story = models.ForeignKey(StoryTemplate, on_delete=models.CASCADE)
    text = models.TextField()
    order = models.IntegerField()

class GameSession(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    current_round = models.IntegerField(default=1)
    story = models.ForeignKey(StoryTemplate, on_delete=models.PROTECT)

class GamePlayer(models.Model):
    session = models.ForeignKey(GameSession, on_delete=models.CASCADE)
    player = models.ForeignKey(Player, on_delete=models.CASCADE)
    role = models.ForeignKey(Role, on_delete=models.SET_NULL, null=True)
    score = models.IntegerField(default=0)

class Vote(models.Model):
    round_number = models.IntegerField()
    session = models.ForeignKey(GameSession, on_delete=models.CASCADE)
    voter = models.ForeignKey(GamePlayer, on_delete=models.CASCADE, related_name='votes')
    suspect = models.ForeignKey(GamePlayer, on_delete=models.CASCADE, related_name='suspicions')
```
This structure mirrors the ERD. In Django `settings.py`, the default database can be SQLite (useful for dev), switching to PostgreSQL in production.

## 39. DRF Serializer Design  
Corresponding serializers (DRF) might include:  
- `PlayerSerializer` (fields: id, name)  
- `RoleSerializer` (id, name, description)  
- `StoryTemplateSerializer` (id, title, description)  
- `ClueSerializer` (id, story, text, order)  
- `GameSessionSerializer` (id, story, current_round, list of GamePlayer)  
- `GamePlayerSerializer` (id, player, role, score)  
- `VoteSerializer` (id, round_number, voter, suspect)  

These serializers control which fields are exposed via the API and handle nested relationships (e.g., include player names inside GamePlayer).  

## 40. API Specification  

### Authentication  
- **POST** `/api/token/` – Obtain JWT token (username/password) (Future online).  
- **POST** `/api/token/refresh/` – Refresh JWT.

### Game Sessions  
- **POST** `/api/game-sessions/` – Create new game session.  
  - **Body:** `{ "story_id": 5, "rounds": 3 }`  
  - **Response:** `201 Created`: `{ "id": 42, "story": 5, "current_round": 1 }`  
- **GET** `/api/game-sessions/` – List all sessions (admin).  
- **GET** `/api/game-sessions/{id}/` – Retrieve session details (players, scores, current round).  
  - **Response:** e.g. `{ "id":42, "story": { "id":5, "title":"Haunted Mansion" }, "players": [...], "current_round":1 }`.  

### Players in Session  
- **POST** `/api/game-sessions/{id}/players/` – Add players to session.  
  - **Body:** `{ "players": [ {"name": "Alice"}, {"name":"Bob"} ] }`  
  - **Response:** `201 Created`: list of GamePlayer entries.  
- **DELETE** `/api/game-sessions/{id}/players/{player_id}/` – Remove a player (before game start).

### Actions & Voting (Session Updates)  
- **POST** `/api/game-sessions/{id}/secret-action/` – Submit the Thief’s secret action for current round.  
  - **Body:** `{ "player_id": 7, "action": "Steal" }`  
  - **Response:** `200 OK`: `{ "message": "Action recorded" }`.  
- **POST** `/api/game-sessions/{id}/votes/` – Submit all votes for current round.  
  - **Body:** `{ "votes": [ {"voter_id":7, "suspect_id":9}, ... ] }`  
  - **Response:** `200 OK`: tallies or confirmation.  
- **GET** `/api/game-sessions/{id}/round-result/` – Compute and retrieve the outcome of current round (who was eliminated, scoring).  
  - **Response:** `{ "eliminated_player": 9, "was_thief": false, "scores": [{"player":7, "score":2}, ...] }`.

### Story Content  
- **GET** `/api/story-templates/` – List available stories.  
- **GET** `/api/story-templates/{id}/` – Get details (incl. clues array).  
- **GET** `/api/clues/?story={id}` – List clues for story (if separate).

### Error Responses  
- `400 Bad Request` for validation errors (e.g., duplicate names).  
- `401 Unauthorized` for protected endpoints (when auth implemented).  
- `404 Not Found` if session or resource ID does not exist.  

All endpoints return JSON. In MVP offline mode, these are not used, but our client will call equivalent local services. 

## 41. Authentication Strategy (Offline + Future)  
- **Offline:** No login required. A **Guest** mode assumes all players are local, identified by entered names. No user accounts or PII are handled in MVP.  
- **Future Online:** Implement JWT-based authentication using Django REST Framework’s SimpleJWT. Clients obtain tokens (`/api/token/`) and include `Authorization: Bearer <token>` in API calls. User accounts will allow saving profiles, syncing game state, and leaderboards.  

## 42. Security Requirements  
- **Offline Data:** Store minimal sensitive data (no passwords). Ensure local storage uses encrypted preferences (MMKV encryption).  
- **Integrity:** Validate all inputs (no SQL injection since using ORM).  
- **Anti-Cheating:** Don’t reveal secret info in global state. Use ephemeral state stores that reset after each round.  
- **Network (Future):** Use HTTPS for all API calls. Protect against common web attacks via DRF (e.g. using CSRF tokens or JWT). Rate-limit login attempts.  
- **Dependencies:** Only use well-maintained libraries; keep them updated to avoid known vulnerabilities.  

## 43. Business Rules  
- **One Thief Rule:** Exactly one player is Thief each round.  
- **Special Roles:** Detective can gain extra clue info; Witness knows one truth fact (optional role mechanics to define).  
- **Voting:** Every player votes once, including the Thief. No skipping votes; if tie, no one is eliminated.  
- **Round Length:** Each round is fixed duration (discussion timer).  
- **Winning:** Innocents/Detective win the round if Thief is eliminated. Thief wins if not caught by final round.  
- **Score Updates:** For example, Innocents/Detective get 1 point each for a correct outcome; Thief gets points for escaping or recruiting (as defined).  
- **Pass Device:** Players must not skip turns or view others’ private screens. Enforcement is social and via UI cues only.  

## 44. Validation Rules  
- **Lobby:** Name fields cannot be empty; no duplicates; minimum 4 names required to start.  
- **Settings:** Timer/minutes are within allowed range (e.g. 30–300 seconds). Rounds between 1 and 10.  
- **Actions:** Thief’s action selection must be among allowed list.  
- **Votes:** Each player submits exactly one vote. Must vote for a valid player ID (not oneself, if we enforce that).  
- **Data Types:** All numeric IDs and scores are integers, texts are sanitized (no scripts).  

## 45. Edge Cases  
- **Min Players:** Exactly 4 players edge: roles must still make sense (e.g. Detective always present if ≥4). Ensure system handles 4 vs 12 players transitions.  
- **Even Split Voting:** If votes tie, define outcome (e.g. randomly choose or treat as no elimination).  
- **Timer End Early:** If a player hits “End Discussion” early, the app should still proceed to the next phase.  
- **App Backgrounded:** If the user backgrounds the app mid-round, time should pause or resume appropriately.  
- **No Votes Cast:** Unlikely if UI enforced, but if any player fails to vote (e.g. app quit), handle by treating as abstain.  
- **Interruptions:** If audio narration is playing and interrupted by call, pause narration.  

## 46. Error Handling  
- **Invalid Input:** Show clear inline messages (e.g. “Enter at least 4 unique names”).  
- **Storage Failure:** If reading/writing SQLite fails, log the error and prompt user with a fallback message (“Data could not be saved”); the app can continue with volatile memory.  
- **Unexpected Crash:** Implement global error handler to catch JS exceptions and log (future integration with Sentry). Offer a clean restart option.  
- **State Out of Sync:** Before each critical step (e.g. voting), verify game state integrity (e.g., correct round number). If mismatch, reset game.  

## 47. Notifications  
- **Local Notifications:** Not needed for core gameplay (instant, local).  
- **Future Push (Phase 2):** Optionally, if online, send reminders to return to unfinished games, or notify friends when a shared game is ready. Use platform push services (FCM, APNs).  

## 48. Third-Party Integrations  
- **React Native Libraries:**  
  - **Navigation:** `@react-navigation/native`  
  - **State:** `zustand`  
  - **Storage:** `react-native-sqlite-storage`, `react-native-mmkv-storage` or AsyncStorage.  
  - **UI Components (optional):** React Native Paper or NativeBase for standard widgets.  
  - **Form Handling:** `react-hook-form` for form validations (e.g. Lobby inputs).  
  - **Vector Icons:** `react-native-vector-icons` for UI icons.  
  - **Animations:** `react-native-reanimated` / `react-native-animatable` for smooth effects.  
- **Audio:** Use `expo-av` (if expo) or `react-native-sound` for playing voice/music.  
- **Testing:** `jest`, `@testing-library/react-native`, `detox` or `maestro` for automation.  
- **Analytics (future):** `@react-native-firebase/analytics` (Firebase) or `amplitude`.  
- **Maps/Social (future):** Not applicable unless adding new modes.  

No in-app payments or ad SDKs in MVP. Use minimal plugins to keep footprint small.

## 49. Django Backend Architecture  
*(For Phase 2 Online Mode)*  
- **Django Project Layout:** Use multiple apps: `accounts/` (user auth), `game/` (sessions, votes, scoring), `stories/` (story and clue data). Keep `settings/` modular (development vs production settings).  
- **REST API:** Leverage Django REST Framework (DRF). Create routers for endpoints (as per Section 40).  
- **Models/ORM:** Defined in each app as above. Use Django migrations to evolve schema.  
- **Services Layer:** Custom Python modules for game logic (role assignments, vote tally). DRF Views call these services.  
- **Database:** SQLite for local development; switch to PostgreSQL in production for robustness (Django supports both out of the box).  
- **Authentication:** Use DRF SimpleJWT for token auth. Protect endpoints with permission classes (e.g. only authenticated users can create sessions).  
- **Static & Media:** Not applicable (no user-uploaded media).  
- **Admin Panel:** Enable Django Admin for story/clue management (add new templates without code deploy).  
- **Background Tasks:** (Future) For scalable sync or emails, use Celery + Redis.  
- **Version Control:** Entire project in Git, separate from frontend repo (or monorepo).  

This backend will run locally during development (for integration testing) and on a cloud server for production.

## 50. React Native Frontend Architecture  
- **Feature-Based Structure:** Organize `src/` into feature folders:  
  ```
  src/
    features/
      Game/         # screens, components, hooks for gameplay flow
      Setup/        # lobby and player input
      Story/        # story/clue content management
      UI/           # common UI components (buttons, cards, modals)
      State/        # Zustand stores (game store, settings store)
    navigation/      # navigation stacks and screen routing
    services/        # API clients, SQLite access layer
    assets/          # images, audio files, fonts
    App.tsx          # entry point
  ```  
- **Clean Architecture:** Separate domain logic (services, stores) from presentation (React components). For example, a `GameEngine` service can orchestrate rounds, used by UI.  
- **State Management:** Zustand stores defined per feature: e.g. a `useGameStore` for current session state (players, scores, clues), a `useSettingsStore` for preferences. Components subscribe to only needed state slices.  
- **Communication Flow:** UI dispatches actions (e.g. startGame, castVote) to Zustand. Services update state accordingly. All data flows are single-source: the store is the source of truth for current game.  
- **Hooks & Context:** Use React Hooks (useState, useEffect) for component-local logic. Use Context sparingly (e.g. ThemeContext if implementing theming).  
- **UI Components:** Reusable components for buttons, text inputs, modals, etc., following the Design System.  
- **Navigation:** React Navigation stacks/screens defined in `navigation/`.  
- **API Layer:** Although offline, prepare an `ApiClient` abstraction: currently stubbed to local services, later to real HTTP calls.  
- **Assets Handling:** Images and sounds loaded via `require` or `import`. Use asset bundler for packager.  
- **Platform Modules:** Handle platform differences with `Platform` checks or separate files (if needed).  

## 51. Folder Structure (Backend)  
```
backend/
├── manage.py
├── requirements.txt
├── project/                # Django project
│   ├── __init__.py
│   ├── settings/
│   │    ├── base.py
│   │    ├── dev.py
│   │    └── prod.py
│   ├── urls.py
│   └── wsgi.py
├── accounts/               # auth app
│   ├── models.py
│   ├── views.py
│   ├── serializers.py
│   └── urls.py
├── game/                   # game logic app
│   ├── models.py
│   ├── views.py
│   ├── serializers.py
│   └── services.py
├── stories/                # story templates app
│   ├── models.py
│   ├── views.py
│   ├── serializers.py
│   └── urls.py
├── core/                   # common utilities (e.g., mixins, permissions)
└── tests/                  # backend tests
```

## 52. Folder Structure (Frontend)  
```
MyApp/          
├── src/
│   ├── App.tsx
│   ├── navigation/         # React Navigation setup
│   ├── features/
│   │   ├── Game/
│   │   │   ├── GameScreen.tsx
│   │   │   ├── RoleReveal.tsx
│   │   │   ├── DiscussionTimer.tsx
│   │   │   ├── VotingScreen.tsx
│   │   │   └── gameService.ts
│   │   ├── Setup/
│   │   │   ├── LobbyScreen.tsx
│   │   │   └── PlayerInput.tsx
│   │   └── Common/         # UI elements used across features
│   │       ├── Button.tsx
│   │       ├── Header.tsx
│   │       └── LoadingSpinner.tsx
│   ├── state/
│   │   ├── gameStore.ts    # Zustand store for game state
│   │   └── settingsStore.ts
│   ├── services/
│   │   ├── storage.ts      # SQLite/AsyncStorage access
│   │   └── gameApi.ts      # stubbed for local or real API
│   └── assets/
│       ├── images/
│       └── audio/
└── ...
```
This structure promotes modularity: each feature encapsulates its screens, state, and services. It also aligns with Clean Architecture by separating concerns.

## 53. State Management Strategy  
- **Zustand Stores:** One central store per feature (e.g. `useGameStore`) holds immutable state: list of players, current roles, round number, etc. Actions (thunks) modify state for transitions (e.g. `startGame()`, `castVote()`).  
- **Persisted State:** Use middleware (like `zustand/middleware`) to persist certain slices to AsyncStorage or MMKV (e.g. game settings, high scores). This ensures data survives app restarts.  
- **State Flow:** Components dispatch actions (on button press) that update the store. Other components subscribe to store changes and re-render. E.g., after votes, the GameResult component observes store changes and displays outcome.  
- **Local vs Server State:** In MVP, all state is local. In future, the store could sync with remote state (e.g. a server-validated action can commit to store). Design actions to work with or without network.  

Using Zustand avoids boilerplate and provides performant updates (it’s “compact, fast, and scalable”). We will organize the state so that unrelated updates don’t trigger unnecessary re-renders (via selectors).

## 54. Offline Synchronization Strategy  
- **MVP (Offline):** No sync needed; all writes go to local SQLite immediately (e.g. storing a completed round’s data). Local store is source-of-truth.  
- **Transition to Online:** When internet is available (Phase 2), implement a sync mechanism:  
  - Queue up local events (game results, votes) and POST them to the server when online.  
  - Use optimistic updates: the UI reflects the action immediately; background sync handles confirmation.  
  - Resolve conflicts by giving server priority (since offline is primarily solo-play, conflicts are minimal).  
- **Offline Guarantees:** The architecture will detect offline status (NetInfo) and disable online-only features.  
- **Data Caching:** Cache API responses (e.g. story templates) in local DB so game can still use them offline.  
- **Tooling:** In future, consider libraries like **WatermelonDB** or **Electrify** if complex conflict resolution is needed, but for initial sync plain REST with timestamp checks may suffice.

## 55. Performance Requirements  
- **Startup:** App launches cold in <2s on typical device (Android 9/iPhone 11).  
- **Memory:** Average RAM usage <200MB. Test on devices with 2GB RAM.  
- **UI:** 60fps animations. Heavy screens (story with images) should preload assets.  
- **Storage Access:** Reading story data from SQLite should not block UI (use async patterns).  
- **Benchmark:** Target screenshot load and clue generation under 100ms. Wherever possible, reuse in-memory objects rather than fresh computations.  

*Tip:* The choice of MMKV (vs AsyncStorage) is in part to meet these goals: its faster I/O means data reads/writes (like saving settings or scores) are almost instantaneous. 

## 56. Scalability Plan  
- **Content Scaling:** Story templates, roles, clues should be data-driven. New content added via data files or Django admin means minimal code changes.  
- **User Scaling (Phase 2):** Deploy Django on scalable infra (e.g. Kubernetes or managed service). Use PostgreSQL with indices on important fields (session ID, user ID).  
- **Code:** Keep backend stateless (session managed via tokens), allowing horizontal scaling. Frontend code is already cross-platform, so onboarding new platforms (e.g. React Native Windows) is easier.  
- **Process:** Track technical debt. Have regression tests to ensure new features don’t break existing flows.  
- **Cloud:** If load grows, use CDNs for static assets (images/audio). Consider splitting story assets into on-demand downloads to reduce initial app size.  

## 57. Analytics Strategy  
- **Offline Logging:** For MVP, implement an in-app logger capturing key events (game started, round ended, win/loss). Store logs locally. Optionally prompt user to send logs via email or debug share.  
- **Online Analytics:** Integrate Firebase Analytics or Amplitude once online features exist. Track screens visited, time in game, number of rounds, frequency of roles (to see balance), and feature usage (e.g. which secret actions are chosen most).  
- **Event Examples:** `game_started`, `round_completed`, `player_voted`, `achievement_unlocked`.  
- **User Privacy:** Any analytics will be opt-in (e.g. “Help improve game” toggle) and collect no PII.  

## 58. Logging & Monitoring  
- **Client (App):** Use a logging library (e.g. `react-native-logger`) to record JS errors. On catch, send logs to a monitoring service (Sentry or Crashlytics) when internet is available.  
- **Backend:** Use Django logging to write to stdout (captured by hosting environment). Monitor errors via Sentry (Python SDK) and set alerts on exceptions.  
- **Monitoring:** For servers, use uptime monitors (e.g. health-check endpoint). Log slow queries or high error rates.  
- **User Feedback:** Implement an in-app “Report Issue” to gather user screenshots/logs for debugging (optional).  

## 59. Testing Strategy  
- **Static Analysis:** Use ESLint and TypeScript to catch errors early.  
- **Unit Tests:**  
  - *React Native:* Use Jest for all logic functions and Redux/Zustand stores. The default RN Jest setup is preconfigured. For example, test the role assignment function, scoring calculations, and UI components render correctly with given state.  
  - *Backend:* Use Django’s test framework (unittest/pytest) to test API endpoints, model behavior, and services.  
- **Component Tests:** Use React Native Testing Library to render components (Lobby, Voting screen) in isolation and assert they display correctly with given props/state.  
- **End-to-End Tests:**  
  - *Detox:* For advanced E2E flows, as it waits for React Native idle state. Good for detailed flow testing on simulators (with Node.js integration).  
  - *Maestro:* For simpler black-box E2E on real devices. Easy YAML script writing and <1% flakiness rate. We can use Maestro for critical flows (new game to scoring).  
  - *Jest (snapshots):* For verifying UI screen snapshots (splash, home).  
- **Manual QA:** Test on multiple devices/OS versions. Focus on edge cases (e.g. lowest player count, fastest taps).  
- **CI Testing:** Configure CI to run all tests on commit. For example, a GitHub Actions job can run `yarn test` (unit) and optionally build the app for smoke tests.  

## 60. QA Checklist  
- [ ] **Functionality:** All user stories work as intended.  
- [ ] **Offline Mode:** Disable network (Airplane Mode) and ensure game still runs fully.  
- [ ] **UX Flows:** Screen transitions are smooth; no dead ends. Check back-button behavior.  
- [ ] **Edge Cases:** Less than min players, rapid button presses, timer skip.  
- [ ] **Accessibility:** Screen reader can navigate Lobby and Game screens. Check color contrast with a tool.  
- [ ] **Localization:** (If future) Verify text fits in UI.  
- [ ] **Performance:** Test memory and CPU; no jank during animations (profile).  
- [ ] **Stability:** Long session (many rounds) without crash.  
- [ ] **Data Integrity:** After each round, scores and states are correct. Verify with known scenarios.  
- [ ] **Storage:** Kill and restart app mid-game – it should resume or reset gracefully.  
- [ ] **UI Checks:** No overlapping elements, correct icons, no typos.  
- [ ] **Device Tests:** On a set of test devices (older Android 8, latest Android, iPhone 11, iPad if possible).  
- [ ] **Security:** No sensitive logs in console; no personal data stored.  
- [ ] **Documentation:** Ensure dev setup guide works (see Section 68).  

## 61. Deployment Strategy  
- **Build Process:**  
  - *Android:* Use Gradle via CLI (`./gradlew assembleRelease`). Sign the APK with the release keystore.  
  - *iOS:* Use Xcode build (or `xcodebuild`) to archive and export IPA. Manage certificates and provisioning profiles.  
- **Distribute to Testers:** Use Google Play Internal Test Track and Apple TestFlight for alpha/beta. Upload artifacts via CLI (Fastlane or manual).  
- **App Store Submission:**  
  - Prepare listing (description, screenshots, icons) in both Google Play Console and App Store Connect.  
  - Use semantic versioning (e.g. v1.0.0).  
  - For iOS, follow Apple review guidelines (Privacy Policy if collecting any data).  
- **Rollback Plan:** If a release has critical bug, plan to hotfix (v1.0.1) quickly. Maintain a changelog.  
- **Code Signing:** Securely store keystore/keys (use GitHub Secrets or environment vars in CI).  
- **Offline First Disclaimer:** Make clear in app description that offline play is supported.

## 62. CI/CD Recommendations  
Use **GitHub Actions** with separate jobs for Android and iOS builds (see example below):  

```yaml
# Example simplified workflow for RN
name: Mobile Build

on: [push]

jobs:
  android:
    name: Android Build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          java-version: '17'
      - uses: actions/setup-node@v3
        with:
          node-version: '18.x'
      - run: yarn install --frozen-lockfile
      - run: |
          cd android
          ./gradlew assembleRelease
      - uses: actions/upload-artifact@v4
        with:
          name: app-release-android
          path: android/app/build/outputs/apk/release/*.apk

  ios:
    name: iOS Build
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v3
        with:
          node-version: '18.x'
      - run: yarn install --frozen-lockfile
      - run: |
          cd ios
          pod install --repo-update
      - run: |
          cd ios
          xcodebuild clean archive \
            -workspace TheMissingMillions.xcworkspace \
            -scheme TheMissingMillions \
            -configuration Release \
            -archivePath $PWD/build/TheMissingMillions.xcarchive
      - run: |
          cd ios
          xcodebuild -exportArchive \
            -archivePath $PWD/build/TheMissingMillions.xcarchive \
            -exportOptionsPlist ExportOptions.plist \
            -exportPath $PWD/build
      - uses: actions/upload-artifact@v4
        with:
          name: app-release-ios
          path: ios/build/*.ipa
```

This builds on every push. You can extend it to: run `yarn test` before building; use Fastlane for store deployment; and add caching for Gradle/Pods. Secure signing keys as encrypted secrets.  

*(Citing example steps from Elozino Ovedhe’s guide.)*

## 63. Maintenance Plan  
- **Codebase:** Keep dependencies updated (especially React Native and libraries). Use Dependabot or similar.  
- **Bug Tracking:** Log issues in a ticket system (e.g. GitHub Issues). Prioritize fixes vs. new features.  
- **Content Updates:** Have a process for adding new stories (e.g. a pipeline to import new JSON/XML templates).  
- **Release Cycle:** Plan minor updates every 1-2 months. Patch critical bugs immediately.  
- **Documentation:** Maintain updated README and API docs. Include changelogs.  
- **Community Feedback:** Monitor reviews and social channels. Use feedback to iterate on gameplay and balance.  
- **Backup:** For local data (in Phase 2), implement regular database backups.

## 64. Product Backlog  
*(Example high-level backlog items, prioritized)*  
- [Must] Player name input and validation (US1)  
- [Must] Role randomization logic (US2)  
- [Must] Story template and clue engine with sample stories (US3/US4)  
- [Must] Discussion timer and action screens (US5/US6)  
- [Must] Voting UI and outcome calculation (US7/US8)  
- [Must] Truth replay narrative (US9)  
- [Should] Audio narration for story and clues  
- [Should] Settings screen (sound toggle, tutorial)  
- [Should] Animations for transitions and scoring  
- [Could] Polish UI/UX (lottie animations, dynamic backgrounds)  
- [Won’t (MVP)] Chat or online play, social share  

Each backlog item will expand into development tasks (see next sections).

## 65. Development Phases  
1. **Phase 1 – Core Engine:** Implement game logic (roles, clue timing, scoring) and basic UI skeleton without polish. (Sprints 1–2)  
2. **Phase 2 – UI & UX:** Build final UI components, wire up navigation, and add audio/visual feedback. Integrate local storage persistence. (Sprints 3–4)  
3. **Phase 3 – Testing & Polish:** Thorough QA, fix bugs, optimize performance. Add any deferred UI improvements. Begin internal beta. (Sprint 5)  
4. **Phase 4 – Release Prep:** Final bug fixes, localization support check, prepare store assets and descriptions. Submit to app stores. (Sprint 6)  
5. **Phase 5 – Post-Launch:** Monitor crash reports, iterate on minor fixes, and collect user feedback. Plan Phase 2 features.  

Each phase spans ~2–4 weeks depending on team size.

## 66. Sprint Breakdown  
- **Sprint 1:** Lobby Screen, Player Model, Role Assignment Logic, Navigation Setup. Write tests for role assignments.  
- **Sprint 2:** Story/Clue Engine, Discussion Timer screen, Secret Action screen. Test clue scheduling.  
- **Sprint 3:** Voting Screen, Result Calculation, Truth Replay screen content flow. Integrate SQLite for story data.  
- **Sprint 4:** Scoreboard, Settings/Tutorial, polish UI/UX (animations, sounds). Accessibility adjustments.  
- **Sprint 5:** QA & Bugfix. Finalize all tests. Prepare build pipelines (CI).  
- **Sprint 6:** Release tasks: App icon design, store listing, final polishing.  

This breakdown is high-level; tasks will be detailed in the backlog.

## 67. Task Breakdown by Feature  
- **Lobby Setup:**  
  - *Design:* Create player name input component.  
  - *Backend:* N/A (local only).  
  - *Frontend:* Implement LobbyScreen with dynamic list of text inputs.  
  - *State:* Save names to store. Validate count ≥4.  
  - *Testing:* Ensure start disabled when <4 players.  
- **Role Assignment:**  
  - *Design:* Display role reveal card.  
  - *Logic:* Write function to pick one Thief and (if needed) others. (Unit test: correct counts and randomness.)  
  - *UI:* RoleReveal screen reading from store, then hiding.  
  - *Edge:* Verify no duplicate roles.  
- **Clue Engine:**  
  - *Data:* Define story data schema in SQLite or JSON.  
  - *Logic:* Function to retrieve clues in order, one per round stage. (Test all clue texts show.)  
  - *UI:* ClueScreen to display clue text/image.  
- **Discussion Timer:**  
  - *UI:* Timer component.  
  - *Logic:* Trigger next phase when timer ends or skip. (Test timer resets properly.)  
- **Secret Action:**  
  - *Data:* List actions per role.  
  - *UI:* SecretActionScreen for Thief (buttons).  
  - *Logic:* Record Thief’s choice to game state.  
- **Voting:**  
  - *UI:* VotingScreen with radio buttons or icons.  
  - *Logic:* Tally votes and determine eliminated. (Handle ties.)  
  - *Edge:* Disallow voting without selection.  
- **Outcome & Replay:**  
  - *UI:* OutcomeScreen (text based on result).  
  - *Logic:* Compile “truth” story string from stored game data.  
- **Scoring:**  
  - *Logic:* Calculate and update scores in store. (Test point awarding.)  
  - *UI:* Update Scoreboard screen.  
- **Persistence:**  
  - *Storage:* On game end or pause, save session data to SQLite.  
  - *Reload:* If app relaunched, prompt “Resume last game” (optional).  

## 68. Developer Handoff Checklist  
Before coding begins:  
- [ ] All requirements documented in this design doc.  
- [ ] UX/UI designs or mockups reviewed (assets ready or placeholders).  
- [ ] Finalize tech stack and library versions (React Native, Zustand, etc.).  
- [ ] Environment setup instructions (node version, SDKs) provided.  
- [ ] API contract (endpoints & data models) reviewed.  
- [ ] Code style guide agreed (eslint rules, code formatting).  
- [ ] Access to any required assets (images, fonts, audio) granted.  

Before releasing a feature:  
- [ ] Unit tests cover new logic.  
- [ ] Manual smoke test of user flow passes.  
- [ ] Code review completed (peer review) and merged.  
- [ ] Story in issue tracker marked tested/resolved.  

## 69. Definition of Done  
A feature/story is done when:  
- It meets **all acceptance criteria** (Section 23).  
- Code is written, reviewed, and merged.  
- Automated tests (unit) pass with 100% of new code covered.  
- UI screens match mockups and are cross-device tested.  
- No known bugs in that area (QA approved).  
- Required documentation (comments, README updates) is complete.  

Anything not meeting these is not “done.”

## 70. Final Project Summary  
The Missing Millions is fully defined from concept to code-ready detail. We have established a **compelling offline-first game concept** with clear differentiation (rich stories + social deduction). The **React Native + Django** tech stack (with RN for MVP and Django/DRF in Phase 2) is well-justified: it ensures cross-platform reach and future scalability without overengineering the initial offline experience. 

This document has identified target users, business objectives, and success metrics; outlined every feature with user stories and acceptance tests; and specified the technical architecture, from database ERD to API contracts. Citations to best practices guide our decisions (e.g. why Zustand for state, SQLite for local data, or how CI can be set up). 

With these plans in hand, designers and developers can confidently proceed: UI/UX teams have the screen and style specs, engineers have the architecture and data models, and QA knows exactly how to verify functionality. The result is a production-ready blueprint that allows building The Missing Millions end-to-end, ensuring that once implemented, the game will delight users with smooth gameplay and strong narrative impact – all without a single internet connection. 

