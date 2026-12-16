# HM-Platform Frontend & Full-Stack Audit Report

**Date:** October 29, 2026  
**Auditor:** Senior Full-Stack & Next.js Systems Engineer  
**Status:** Phase 1 Complete (No Code Changes Yet)  
**Target Repositories:** `HM-FE` (hungers-marketing-fe) & `HM-BE` (hungers-marketing-be)

---

## Executive Summary of Findings

1. **Monolithic Components (> 300 Lines Violations):**
   - **9 `.tsx` files** exceed the 300-line hard ceiling. The most severe violators are `components/ui/sidebar.tsx` (774 lines), `components/public/case-studies/CaseStudyDetailPage.tsx` (632 lines), and `components/admin/live-chat/LiveChatClient.tsx` (626 lines).
   - In addition, `HM-BE/services/socket.service.ts` is a 504-line monolithic file lacking modular handler separation.

2. **Severe Critical Path Bloat from Icon Overuse:**
   - `react-icons` is imported across **63 files**. The bundle analyzer revealed that `react-icons/lu` alone generates an initial client chunk of **672.8 KB parsed** (1.75 MB stat size, 75.4 KB gzip) which is shipped to almost every page on initial load via entrypoint duplication. Replacing `react-icons` with modular `lucide-react` and inline SVGs will immediately eliminate ~730 KB of parsed JavaScript.

3. **Client Component ("use client") Proliferation:**
   - **96 files** (44% of all UI files) declare `"use client"`. Multiple full-page templates and static presentation sections (e.g., `AboutTechnologiesSection.tsx`, `CtaBanner.tsx`, `FaqSection.tsx`, `WhoWeAreSection.tsx`, `WhyUsSection.tsx`) are marked `"use client"` purely for Framer Motion entrance effects, forcing all their children and markup to hydrate on the client.

4. **Chat Architecture & Inefficient Polling:**
   - The live chat currently operates on heavy REST polling:
     - Public chat widget (`LiveChatWidget.tsx`): polls messages every **8 seconds** when socket is disconnected, and every **30 seconds** when connected.
     - Admin live chat (`LiveChatClient.tsx`): polls conversations every **10 seconds**, conversation details every **6 seconds**, and KPIs every **15 seconds**.
     - Sockets bypass RTK Query cache; incoming socket events trigger full REST refetch queries (`refetchConversations()`, `refetchActiveConv()`) instead of streaming updates (`onCacheEntryAdded`).
     - State is duplicated across local `useState` arrays and RTK Query cache.
     - No message delivery ACKs, no client-side `clientMessageId` idempotency keys, and no optimistic delivery state machine.

5. **Memory Leak Risks:**
   - **22 files** contain `useEffect` hooks. Several event listeners and intervals lack teardown logic.
   - `HeroGrowthScene.tsx` sets up a 3D Three.js scene (mesh, textures, geometry, animation loop) without systematic disposal of geometries, materials, and textures on unmount.
   - Admin socket listeners in `LiveChatClient.tsx` and visitor listeners in `LiveChatWidget.tsx` are repeatedly bound and not integrated cleanly with lifecycle boundaries.

6. **Folder Ownership & Typing Discipline:**
   - Missing `validations/` folder: form schemas are missing or handled ad-hoc with manual error state dictionaries.
   - `urls.ts` is misplaced in the project root rather than `constants/urls.ts`.
   - **22 files** declare inline `type` and `interface` definitions instead of centralizing them in `types/`.

---

## 1. Files Exceeding 300 Lines (.tsx)

The following 9 files violate Rule 1 (strict 300-line ceiling):

| # | File Path | Line Count | Primary Cause of Bloat | Planned Refactoring Strategy |
|---|---|---|---|---|
| 1 | `components/ui/sidebar.tsx` | **774** | Monolithic compound primitives (header, menu, rail, triggers, groups) | Decompose into modular subcomponents under `components/ui/sidebar/` |
| 2 | `components/public/case-studies/CaseStudyDetailPage.tsx` | **632** | Entire case study template (hero, stats, challenges, solution, results, CTA) in one file | Split into dedicated subcomponents under `components/public/case-studies/` |
| 3 | `components/admin/live-chat/LiveChatClient.tsx` | **626** | Conversation list, chat stream, composer, KPI badges, user profile sidebar in one file | Split into `ConversationSidebar`, `MessageStream`, `ChatComposer`, `ChatUserProfile` |
| 4 | `components/layout/LiveChatWidget.tsx` | **472** | Launcher button, pre-chat intake form, active chat stream, composer, and socket logic in one file | Split into `ChatLauncher`, `ChatPreForm`, `ChatWindow`, `ChatMessageList`, `ChatMessageInput` |
| 5 | `components/admin/AdminCustomersClient.tsx` | **454** | Customer table, filter bar, export handler, create/edit modal in one file | Split table, filter bar, and customer modals into subcomponents |
| 6 | `components/ui/chart.tsx` | **364** | Tooltip, legend, and chart container wrapper logic bundled together | Separate chart primitives, tooltip helper, and legend components |
| 7 | `components/layout/admin/AdminNav.tsx` | **355** | Complex multi-tier navigation menu, badge indicators, and role filtering | Extract navigation items, sub-menus, and user profile pill |
| 8 | `components/public/booking/BookingForm.tsx` | **332** | Date picker, time slot selector, user details form, and confirmation state | Split into step components: `BookingCalendarStep`, `BookingTimeStep`, `BookingDetailsStep` |
| 9 | `components/public/lead-capture/LeadCapturePopup.tsx` | **321** | Modal shell, form handling, countdown timer, exit intent detector, and success view | Split into trigger hook, popup container, and capture form |

---

## 2. Folder Ownership & Structure Violations

Per the strict folder ownership architecture:

| Category | File Location | Violation | Target Location / Action |
|---|---|---|---|
| **Constants** | `HM-FE/urls.ts` | Config constants living in project root | Move to `HM-FE/constants/urls.ts`, update all `@/urls` imports |
| **Scripts** | `HM-FE/commands.txt` | Raw shell documentation in root | Consolidate into `HM-FE/README.md` under `## Scripts` |
| **Validations** | *Missing* | `validations/` folder does not exist; forms (`BookingForm.tsx`, `LeadCapturePopup.tsx`, `LiveChatWidget.tsx`, `ContactPageContent.tsx`) use ad-hoc validation | Create `validations/` with Zod schemas (`chat.schema.ts`, `booking.schema.ts`, `lead.schema.ts`, `contact.schema.ts`) |
| **Inline Types** | 22 components & pages | Types declared locally inside UI files | Extract all interfaces/types into `types/` (see detail below) |
| **API Calls** | Redux API slices | Multiple overlapping slices (`adminInboxApi.ts`, `hungersApi.ts`, `chatApi.ts`) | Consolidate under a unified `baseApi` with centralized cache tags |

### Detailed Inline Type Violations:
1. `app/admin/submissions/[id]/page.tsx` — `type Props`
2. `app/portfolio/[slug]/page.tsx` — `type Props`
3. `components/admin/users/UserListClient.tsx` — `type UserForm`
4. `components/common/DataTable.tsx` — `interface DataTableProps<TData, TValue>`
5. `components/common/RequirePermission.tsx` — `interface RequirePermissionProps`
6. `components/layout/admin/AdminNav.tsx` — `type NavItem`, `interface AdminNavProps`
7. `components/layout/admin/AdminShellClient.tsx` — `interface AdminShellClientProps`
8. `components/layout/admin/AdminTopBar.tsx` — `interface AdminTopBarProps`
9. `components/layout/LiveChatWidget.tsx` — `type InboxMessage`
10. `components/public/blog/BlogDetailContent.tsx` — `interface Props`
11. `components/public/case-studies/CaseStudyDetailPage.tsx` — `interface CaseStudyDetailPageProps`
12. `components/public/services/ServiceDetailContent.tsx` — `interface Props`
13. `components/ui/badge.tsx` — `interface BadgeProps`
14. `components/ui/button.tsx` — `interface ButtonProps`
15. `components/ui/carousel.tsx` — `CarouselApi`, `UseCarouselParameters`
16. `components/ui/chart.tsx` — `ChartConfig`, `ChartContextProps`
17. `components/ui/form.tsx` — `ControllerProps`, `FieldPath`, `FieldValues`
18. `components/ui/pagination.tsx` — `type PaginationLinkProps`
19. `components/ui/sheet.tsx` — `interface SheetContentProps`
20. `components/ui/sidebar.tsx` — `type SidebarContextProps`
21. `components/ui/sonner.tsx` — `type ToasterProps`
22. `components/ui/toast.tsx` — `ToastProps`, `ToastActionElement`

---

## 3. Client Component ("use client") Audit

There are **96 client components**. Auditing each revealed that many static marketing sections are unnecessarily declared `"use client"` merely to apply simple entry animations:

| Component | Current State | Truly Needs "use client"? | Optimization Path |
|---|---|---|---|
| `components/public/sections/AboutTechnologiesSection.tsx` | `"use client"` | **NO** | Render static markup on server; use CSS animation or isolated micro-island |
| `components/public/sections/CtaBanner.tsx` | `"use client"` | **NO** | Convert to Server Component; static links & copy |
| `components/public/sections/FaqSection.tsx` | `"use client"` | **PARTIAL** | Only the accordion trigger needs client hydration; wrap in Server Component |
| `components/public/sections/ProcessSection.tsx` | `"use client"` | **NO** | Convert to Server Component with pure CSS hover / stagger effects |
| `components/public/sections/StatsSection.tsx` | `"use client"` | **PARTIAL** | Keep stat card layout on server; only `StatCounter` needs client state |
| `components/public/sections/TechStackSection.tsx` | `"use client"` | **NO** | Static grid, convert to Server Component |
| `components/public/sections/WhoWeAreSection.tsx` | `"use client"` | **NO** | Pure marketing content; convert to Server Component |
| `components/public/sections/WhyHungers.tsx` | `"use client"` | **NO** | Pure content; convert to Server Component |
| `components/public/sections/WhyUsSection.tsx` | `"use client"` | **NO** | Pure content; convert to Server Component |
| `components/public/blog/BlogListContent.tsx` | `"use client"` | **PARTIAL** | Server-fetch blog posts; only search input and category filter need client state |
| `components/public/case-studies/CaseStudiesListContent.tsx` | `"use client"` | **PARTIAL** | Server-render initial grid; isolate filter pills |
| `components/layout/public/Navbar.tsx` | `"use client"` | **PARTIAL** | Push client boundary down to mobile menu drawer & active link listener |
| `components/layout/public/SiteWidgets.tsx` | `"use client"` | **YES** | Needs client state, but must lazy-load `LiveChatWidget` on interaction |
| `components/public/sections/HeroGrowthScene.tsx` | `"use client"` | **YES** | WebGL canvas; isolate via `next/dynamic` (`ssr: false`) and load after LCP |

---

## 4. Bundle Analysis & Heavy Dependencies

The production build was compiled with `@next/bundle-analyzer`. Client bundle analysis revealed severe weight on initial entrypoints:

### Top 15 Largest Client Chunks (Parsed / Stat / Gzip):
1. **`59650de3-23f662de01078ece.js` — 672.8 KB parsed** (1,753.8 KB stat, 75.4 KB gzip)  
   *Content:* `node_modules/react-icons/lu/index.mjs` (Initial entrypoint dependency shipped everywhere).
2. **`b536a0f1.ba8c03f17c42d3a3.js` — 339.1 KB parsed** (633.8 KB stat, 81.2 KB gzip)  
   *Content:* `node_modules/three/build/three.module.js` (Three.js WebGL engine).
3. **`3794-6171eec589156688.js` — 236.9 KB parsed** (999.3 KB stat, 65.7 KB gzip)  
   *Content:* Next.js App Router client runtime & segment cache.
4. **`4bd1b696-e199e788e58acf79.js` — 198.9 KB parsed** (611.4 KB stat, 62.4 KB gzip)  
   *Content:* `react-dom` client production runtime.
5. **`bd904a5c.a69e7fc2d4238cf7.js` — 188.2 KB parsed** (1,503.9 KB stat, 50.4 KB gzip)  
   *Content:* `three/src/core` & math utilities.
6. **`framework-3ac202cbb572a346.js` — 185.2 KB parsed** (560.9 KB stat, 58.3 KB gzip)  
   *Content:* React 19 core runtime.
7. **`main-bdeb53bfc25cdb09.js` — 129.0 KB parsed** (383.5 KB stat, 37.9 KB gzip)  
   *Content:* Next.js client bootstrap utilities.
8. **`5909-ca03ddc686c0b893.js` — 117.0 KB parsed** (450.2 KB stat, 37.9 KB gzip)  
   *Content:* `framer-motion` and `motion-dom`.
9. **`3974-ecee94e172309c64.js` — 73.7 KB parsed** (332.4 KB stat, 24.9 KB gzip)  
   *Content:* `@reduxjs/toolkit` and RTK Query runtime.
10. **`1589-30f96ed9d049aa3d.js` — 72.9 KB parsed** (78.8 KB stat, 26.9 KB gzip)  
   *Content:* `styles/motion.ts` animation variant definitions.
11. **`30a37ab2-fdbefa698368d1fd.js` — 57.4 KB parsed** (5,754.0 KB stat, 23.1 KB gzip)  
   *Content:* `node_modules/react-icons/si/index.mjs` (Simple Icons package).
12. **`4861-5a53e637945f9e9d.js` — 40.5 KB parsed** (125.6 KB stat, 12.5 KB gzip)  
   *Content:* `socket.io-client` & `engine.io-client`.
13. **`app/layout-7bae6b8805615c8e.js` — 38.9 KB parsed** (108.7 KB stat, 11.6 KB gzip)  
   *Content:* Eager socket initialization and layout bootstrap.
14. **`6609-cb245b2697c9b16e.js` — 33.1 KB parsed** (64.4 KB stat, 9.1 KB gzip)  
   *Content:* `sonner` toast library.
15. **`8409-0049b4923afd3ae8.js` — 26.7 KB parsed** (103.5 KB stat, 8.4 KB gzip)  
   *Content:* `tailwind-merge` and `clsx` utilities.

### Heavy Library Distribution by Feature:
- **`react-icons`**: Used in **63 files** across public and admin pages. Must be eradicated in favor of `lucide-react` (which tree-shakes cleanly) and static SVG icons.
- **`three`**: Used in `components/public/sections/HeroGrowthScene.tsx` (wrapped by `LazyHeroGrowthScene.tsx`). Ships ~527 KB parsed JS to home page. Must ensure deferred post-LCP dynamic loading and full WebGL memory disposal.
- **`recharts`**: Used in `components/ui/chart.tsx` (admin routes). Must be isolated to admin route chunks only.
- **`@tiptap/*` & `@dnd-kit/*`**: Installed in `package.json`, 0 active source imports.
- **`framer-motion`**: Used in 21 components. Heavy initial evaluation; must adopt `LazyMotion` with `domAnimation` and replace trivial entrance fades with CSS transitions.
- **`date-fns`**: 0 direct imports in source code (installed as transitive/dev).

---

## 5. Memory Leak & Resource Management Audit

| Resource / Pattern | Affected File | Vulnerability | Remediation |
|---|---|---|---|
| **WebGL Resource Disposal** | `components/public/sections/HeroGrowthScene.tsx` | Creates Scene, Camera, WebGLRenderer, Meshes, Geometries, Textures, and `requestAnimationFrame`. Unmount only calls `cancelAnimationFrame` and removes canvas element; does not call `.dispose()` on geometries, materials, or textures. | Implement exhaustive unmount cleanup: dispose geometries, materials, textures, and renderer context. Pause rendering when canvas is off-screen. |
| **Window Event Listeners** | `components/layout/public/Navbar.tsx` | Attaches scroll event listener for sticky header styling without throttle or teardown safeguards. | Ensure cleanup callback in `useEffect` and throttle via `requestAnimationFrame`. |
| **Chat Socket Listeners** | `components/layout/LiveChatWidget.tsx` | Repeatedly attaches socket event listeners (`message:new`, `typing:update`, etc.) on state change. | Migrate to RTK Query's lifecycle streaming (`onCacheEntryAdded`) with explicit `cacheEntryRemoved` listener cleanup. |
| **Admin Polling Intervals** | `components/admin/live-chat/LiveChatClient.tsx` | Runs multiple concurrent `pollingInterval` timers (6s, 10s, 15s) while simultaneously connected to Socket.IO. | Remove polling completely; rely 100% on Socket.IO streaming events writing into the RTK cache. |
| **Redux Store Instantiation** | `redux/store.ts` | Module-level singleton store risk if imported on server during SSR. | Refactor store to App Router-safe `makeStore()` factory pattern with React `useRef` provider. |

---

## 6. Current Chat Implementation Analysis

### Public Visitor Flow:
- **Session Creation:** Calls REST `POST /api/chat/session` via `useCreateChatSessionMutation` with name, email, message.
- **Token Storage:** Stores plain session token string in `localStorage.getItem('hm_chat_token')`.
- **Message Fetching:** Uses `useGetChatMessagesQuery(token)` which polls REST endpoint:
  - 8-second interval when disconnected.
  - 30-second interval when connected.
- **Message Sending:** Sends REST `POST /api/chat/message/:token`.
- **Real-time Synchronization:** Eagerly instantiates `visitorSocket` via `getVisitorSocket(token)` with `auth: { token }`. Socket listener intercepts incoming `message:new` and manually mutates component-level `useState` array, leading to state desynchronization between RTK Query cache and local state.

### Admin Flow:
- **Session Authentication:** Authenticates via HTTP-only cookie `hm_admin_session` sent automatically with credentials.
- **Polling Cadence:**
  - Conversations list: polled every 10 seconds.
  - Active conversation stream: polled every 6 seconds.
  - Inbox KPIs: polled every 15 seconds.
- **Socket Handling:** Listens to `message:new` and invokes REST `refetchConversations()` and `refetchActiveConv()`. Sockets are used merely as a push notification to trigger full REST roundtrips rather than payload streaming.

### Backend Socket Architecture (`HM-BE/services/socket.service.ts`):
- Monolithic 504-line file.
- Lacks structured handler directories (`handlers/`, `middleware/`, `validations/`).
- In-memory rate limiting and typing records without multi-instance scaling provisions.
- Lacks transactional `clientMessageId` idempotency indexing in database schema.

---

## 7. Duplicate Dependencies & Configuration Audit

### Frontend (`HM-FE/package.json`):
1. **`react-icons` vs `lucide-react`**: Both installed. `react-icons` adds 730 KB+ parsed weight. Migrate all icons to `lucide-react` or dedicated SVG components; remove `react-icons`.
2. **`tailwindcss-animate` vs `tw-animate-css`**: Both installed. `tailwindcss-animate` is standard for shadcn/ui. Remove `tw-animate-css`.
3. **`form-data`**: Node.js package installed in client app dependencies. Modern browsers have native `FormData`. Remove `form-data`.
4. **DevDependencies in Production `dependencies`**: `autoprefixer`, `tailwindcss`, `postcss` belong in `devDependencies`.
5. **Root Files**:
   - `urls.ts`: Must be relocated to `constants/urls.ts`.
   - `commands.txt`: Consolidate into `README.md`.
   - `.gitignore`: Add `tsconfig.tsbuildinfo`.

### Backend (`HM-BE/package.json`):
1. **Types in Production `dependencies`**: `@types/compression`, `@types/express`, `@types/hpp`, `@types/multer` are in `dependencies`. Move all `@types/*` to `devDependencies`.

---

## Next Steps: Transition to Phase 2

With Phase 1 audit complete and all findings verified against the live codebase:
- **Phase 2 (Dependency & Config Cleanup)** will remove duplicate/heavy packages, fix config paths, set up `optimizePackageImports`, and configure Next.js 16 build performance.
- **Phase 3 (CSS Performance)** will split `globals.css` into modular stylesheets in `styles/`, eliminate GPU-expensive layer promotions (`will-change`), and replace SVG turbulence filters.
- **Phase 4 (Rendering & Bundle Optimization)** will refactor the 9 bloated components, push `"use client"` to leaves, and optimize heavy libraries.
- **Phase 5 (Redux & RTK Query)** will implement `makeStore()`, centralized `CACHE_TAGS`, and cache invalidation rules.
- **Phase 6 (WebSocket Live Chat)** will transition chat to real-time WebSockets with RTK Query `onCacheEntryAdded`, eliminate polling, and implement the shared typed contract across FE and BE.
- **Phase 7 (Verification & Metrics)** will generate `docs/audit/results.md` and `docs/chat-architecture.md`.
