# Forum UI Redesign — Implementation Plan

> **Scope**: UI-only pass. No API calls, no Redux integration changes.
> **Stack**: React 19, Vite 8, Tailwind 4, DaisyUI 5, react-router 8, RTK (already installed).
> **Date**: 2026-09-25

---

## 1. Current State Audit

### Existing Files
| File | Status | Issue |
|---|---|---|
| `src/App.jsx` | ⚠️ Broken | Imports `Routes/Route` from `react-router` instead of `react-router-dom`; `action` prop on `<Route>` invalid in v8 |
| `src/main.jsx` | ⚠️ Broken | Imports `BrowserRouter` from `react-router` instead of `react-router-dom` |
| `src/pages/Home.jsx` | ⚠️ Stub | Returns `<div>Home</div>` only |
| `src/pages/Login.jsx` | ⚠️ Mixed | Uses Redux `useDispatch`/`useSelector` + `useNavigate` from wrong import |
| `src/pages/Register.jsx` | ❌ Misnamed | Actually contains `loginAction` and `LoginPage` component — should be `LoginPage.jsx` |
| `src/components/Navbar.jsx` | ⚠️ Functional | Uses `react-router` import; needs `user`/`onLogout` props from Redux (deferred to Phase 2) |
| `src/components/CategoryFilter.jsx` | ✅ OK | Pure presentational, needs mock data integration |
| `src/components/LeaderboardItem.jsx` | ✅ OK | Pure presentational |
| `src/components/ThreadInput.jsx` | ✅ OK | Has local state, needs `onCreateThread` prop wired to mock |
| `src/components/ThreadItem.jsx` | ⚠️ Missing dep | Imports `lucide-react` not in `package.json` |
| `src/redux/store.js` | ✅ OK | RTK configureStore with auth reducer |
| `src/redux/slices/authSlice.js` | ✅ OK | Has `createAsyncThunk` but missing `import { createSlice, createAsyncThunk }` |
| `src/api/axiosInstance.js` | ✅ OK | Axios instance pointing to `forum-api.dicoding.dev` |
| `src/index.css` | ✅ OK | CSS variables, dark mode support |
| `src/App.css` | ✅ OK | Tailwind + DaisyUI imports |
| `vite.config.js` | ✅ OK | React + Babel + Tailwind plugins |
| `package.json` | ✅ OK | All deps present except `lucide-react` |

### Import Bug Summary
- `main.jsx` line 3: `from 'react-router'` → should be `from 'react-router-dom'`
- `App.jsx` line 4: `from 'react-router'` → should be `from 'react-router-dom'`
- `Navbar.jsx` line 3: `from 'react-router'` → should be `from 'react-router-dom'`
- `ThreadItem.jsx` line 3: `from 'lucide-react'` → add to package.json or replace with SVG
- `Login.jsx` line 3: `from 'react-router'` → should be `from 'react-router-dom'`
- `authSlice.js` line 1: missing `createAsyncThunk` import

---

## 2. DESIGN.md — Design System Contract

### File: `DESIGN.md` (new, project root)

```markdown
# MemeOverlord — Design System

## Brand
- **Name**: MemeOverlord 🔥
- **Vibe**: Bold, humorous, community-driven meme forum
- **Primary**: #aa3bff (purple accent)
- **Secondary**: #ff6b35 (orange for contrast)
- **Background**: #fff (light) / #16171d (dark)
- **Surface**: #f8f9fa (light) / #1e1f25 (dark)

## Typography
- **Font**: system-ui, 'Segoe UI', Roboto, sans-serif
- **Heading**: font-weight 600, tight tracking
- **Body**: 18px / 145% line-height
- **Code**: ui-monospace, Consolas, monospace

## Components (DaisyUI + Tailwind)
- Navbar: sticky, shadow-md, border-b
- Cards: bg-base-100, shadow-sm, border border-base-200, rounded-xl
- Buttons: btn-primary, btn-outline, btn-ghost variants
- Badges: badge-secondary, badge-outline
- Inputs: input-bordered, input-sm, textarea
- Avatars: rounded-full, border border-base-300

## Layout
- Max-width: 1126px, centered
- Responsive: mobile-first, breakpoints at 1024px
- Footer: minimal, dark mode aware

## Motion
- Hover: shadow-md transition-all (200ms)
- No layout animations
- GPU-composited only (transform, opacity, filter)
```

### Why this matters
`DESIGN.md` is the single source of truth for all UI decisions. Every color, font size, spacing value, and component style must trace back to it. No component gets written without referencing it.

---

## 3. Reusable Components

### Component Library Structure
```
src/components/
├── ui/                    # Generic reusable primitives
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Avatar.jsx
│   ├── Badge.jsx
│   ├── Card.jsx
│   └── Modal.jsx
├── layout/                # Page-level layout
│   ├── Navbar.jsx         # Refactor existing
│   ├── Footer.jsx         # NEW
│   └── Layout.jsx         # NEW (wrapper with Navbar + Footer)
├── forum/                 # Forum-specific
│   ├── ThreadItem.jsx     # Refactor existing
│   ├── ThreadInput.jsx    # Refactor existing
│   ├── CategoryFilter.jsx # Refactor existing
│   ├── LeaderboardItem.jsx # Refactor existing
│   └── ThreadList.jsx     # NEW (maps mock threads)
└── App.jsx                # Keep as-is (routing)
```

### Component Refactoring Rules
1. **All components** must use `react-router-dom` imports
2. **All components** must use `lucide-react` icons (add to package.json) OR inline SVGs
3. **All components** must be pure presentational (no Redux/API logic in Phase 1)
4. **All components** must accept props only — no internal state for data fetching
5. **All components** must reference `DESIGN.md` tokens for colors, spacing, typography

### New Components to Build
| Component | Purpose | Props |
|---|---|---|
| `Footer.jsx` | Site footer with links | None |
| `Layout.jsx` | Wraps pages with Navbar + Footer | `children` |
| `ThreadList.jsx` | Renders list of ThreadItem from mock data | `threads`, `authUserId`, `onUpVote`, `onDownVote` |
| `Button.jsx` | Reusable button wrapper | `children`, `variant`, `size`, `onClick`, `disabled` |
| `Input.jsx` | Reusable input wrapper | `label`, `type`, `value`, `onChange`, `placeholder` |
| `Avatar.jsx` | Reusable avatar image | `src`, `alt`, `size` |
| `Badge.jsx` | Reusable badge | `children`, `variant` |
| `Card.jsx` | Reusable card wrapper | `children`, `className` |

---

## 4. Routes & Pages

### Route Structure (react-router v8)
```
src/
├── pages/
│   ├── Home.jsx              # Forum home with ThreadList + ThreadInput + CategoryFilter
│   ├── Leaderboards.jsx      # Leaderboard page with LeaderboardItem list
│   ├── LoginPage.jsx         # Renamed from Register.jsx (fix misnaming)
│   ├── RegisterPage.jsx      # NEW — registration form (static UI only)
│   └── ThreadDetail.jsx      # NEW — single thread view (static UI only)
├── App.jsx                   # Routes defined here
└── main.jsx                # BrowserRouter entry
```

### Route Definitions in `App.jsx`
```jsx
// FIX: Import from 'react-router-dom'
import { Routes, Route } from "react-router-dom";

// Routes:
// "/"         → Layout → Home (ThreadList + ThreadInput + CategoryFilter)
// "/leaderboards" → Layout → Leaderboards
// "/login"    → Layout → LoginPage
// "/register" → Layout → RegisterPage
// "/threads/:id" → Layout → ThreadDetail
```

### Page Content (Static Mock Data Only)
- **Home**: ThreadInput (form), CategoryFilter, ThreadList (from mock data)
- **Leaderboards**: LeaderboardItem list (from mock data), sorted by score
- **LoginPage**: Form with email/password, no Redux logic (deferred)
- **RegisterPage**: Form with name/email/password, no Redux logic
- **ThreadDetail**: Thread content display, no comments section (deferred)

---

## 5. Static Mock Data

### File: `src/data/mockData.js` (NEW)

```js
export const mockUsers = [
  { id: 1, name: 'Dimas', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=dimas', karma: 1250 },
  { id: 2, name: 'Siti', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=siti', karma: 980 },
  { id: 3, name: 'Budi', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=budi', karma: 740 },
];

export const mockThreads = [
  {
    id: 1, title: 'When the code compiles on first try', body: 'Lorem ipsum dolor sit amet...',
    category: 'relatable', createdAt: '2026-09-20', totalComments: 42,
    user: mockUsers[0], upVotesBy: [1,2], downVotesBy: [],
  },
  // ... 8-10 more threads
];

export const mockCategories = ['relatable', 'dank', 'catmeme', 'gaming', 'coding'];

export const mockLeaderboard = [
  { user: mockUsers[0], score: 1250, rank: 1 },
  { user: mockUsers[1], score: 980, rank: 2 },
  { user: mockUsers[2], score: 740, rank: 3 },
];
```

### Why mock data
- Decouples UI from API/Redux (Phase 1 goal)
- Lets learner see the full UI working immediately
- Easy to swap to real data in Phase 2

---

## 6. Learning Cheatsheet

### File: `LEARNING_CHEATSHEET.md` (NEW)

```markdown
# MemeOverlord — Learning Cheatsheet

## Stack Quick Reference
| Technology | Version | Import |
|---|---|---|
| React | 19 | `import { useState } from 'react'` |
| Vite | 8 | `npx vite` |
| Tailwind CSS | 4 | `@import "tailwindcss"` in CSS |
| DaisyUI | 5 | `@plugin "daisyui"` in CSS |
| React Router | 8 | `import { Routes, Route, Link } from 'react-router-dom'` |
| Redux Toolkit | 2 | `import { configureStore, createSlice } from '@reduxjs/toolkit'` |

## Common Import Mistakes (FIXED)
- ❌ `from 'react-router'` → ✅ `from 'react-router-dom'`
- ❌ `BrowserRouter` from wrong package → ✅ `import { BrowserRouter } from 'react-router-dom'`
- ❌ Missing `createAsyncThunk` import → ✅ `import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'`
- ❌ `lucide-react` not installed → ✅ `npm install lucide-react` or use inline SVG

## DaisyUI Class Quick Reference
- Buttons: `btn btn-primary`, `btn btn-outline btn-sm`, `btn btn-ghost`
- Inputs: `input input-bordered input-sm w-full`
- Textarea: `textarea textarea-bordered w-full`
- Cards: `card bg-base-100 shadow-sm border border-base-200`
- Badges: `badge badge-secondary`, `badge badge-outline badge-sm`
- Avatars: `w-10 h-10 rounded-full border border-base-300`
- Navbar: `navbar bg-base-100 shadow-md px-4 border-b border-base-200`
- Dropdown: `dropdown dropdown-end`, `dropdown-content`

## File Organization Pattern
```
src/
├── components/  # Reusable UI components
│   ├── ui/      # Generic primitives
│   ├── layout/  # Page wrappers
│   └── forum/   # Domain-specific
├── pages/       # Route-level components
├── data/        # Mock data
├── redux/       # Redux store & slices (Phase 2)
├── api/         # API clients (Phase 2)
├── App.jsx      # Routes
└── main.jsx     # Entry point
```

## Verification Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — Oxlint check
- `npm run preview` — Preview production build
```

---

## 7. File-Level Change Map

### NEW Files (to create)
| File | Purpose |
|---|---|
| `DESIGN.md` | Design system contract |
| `src/data/mockData.js` | Static mock data for all pages |
| `src/components/ui/Button.jsx` | Reusable button |
| `src/components/ui/Input.jsx` | Reusable input |
| `src/components/ui/Avatar.jsx` | Reusable avatar |
| `src/components/ui/Badge.jsx` | Reusable badge |
| `src/components/ui/Card.jsx` | Reusable card |
| `src/components/ui/Modal.jsx` | Reusable modal |
| `src/components/layout/Footer.jsx` | Site footer |
| `src/components/layout/Layout.jsx` | Page wrapper |
| `src/components/forum/ThreadList.jsx` | Thread list renderer |
| `src/pages/Leaderboards.jsx` | Leaderboard page |
| `src/pages/RegisterPage.jsx` | Registration page |
| `src/pages/ThreadDetail.jsx` | Thread detail page |
| `LEARNING_CHEATSHEET.md` | Learner reference |
| `IMPLEMENTATION_PLAN.md` | This file |

### MODIFIED Files (to fix)
| File | Change |
|---|---|
| `src/main.jsx` | Fix `BrowserRouter` import to `react-router-dom` |
| `src/App.jsx` | Fix `Routes/Route` import; remove `action` prop; add all routes; wrap in Layout |
| `src/pages/Home.jsx` | Replace stub with full forum UI (ThreadInput + CategoryFilter + ThreadList) |
| `src/pages/Login.jsx` | Rename to `LoginPage.jsx`; fix import; remove Redux logic (Phase 2) |
| `src/pages/Register.jsx` | Rename to `LoginPage.jsx`; create new `RegisterPage.jsx` |
| `src/components/Navbar.jsx` | Fix `react-router` import; make `user`/`onLogout` optional |
| `src/components/ThreadItem.jsx` | Fix `lucide-react` import (add to package.json or inline SVG) |
| `src/redux/slices/authSlice.js` | Add missing `createAsyncThunk` import |
| `package.json` | Add `lucide-react` dependency |

### Files to DELETE
| File | Reason |
|---|---|
| `src/pages/Register.jsx` | Misnamed; contains LoginPage component and loginAction |

---

## 8. Verification Commands

### After Each Phase
```bash
# 1. Install new dependency
npm install lucide-react

# 2. Start dev server
npm run dev

# 3. Verify all routes render without errors
# Navigate to: /, /leaderboards, /login, /register, /threads/1

# 4. Lint check
npm run lint

# 5. Production build
npm run build

# 6. Preview production
npm run preview
```

### Expected Outcomes
- All 5 routes render without console errors
- No `react-router` vs `react-router-dom` import warnings
- `lucide-react` icons render correctly
- Mock data displays in all forum pages
- Dark mode toggle works (CSS variables already defined)
- `npm run lint` passes with zero errors
- `npm run build` completes successfully

---

## 9. Risks

| Risk | Severity | Mitigation |
|---|---|---|
| `lucide-react` not in package.json | Medium | Add to deps; if install fails, use inline SVG icons |
| react-router v8 API changes | High | Verify `react-router-dom` import pattern; v8 uses `Routes`/`Route` from `react-router-dom` |
| `action` prop on `<Route>` invalid in v8 | High | Remove `action` prop; use `useNavigation` or defer to Phase 2 |
| `authSlice.js` missing `createAsyncThunk` import | Medium | Add import; this is a pre-existing bug |
| `Register.jsx` misnamed with `loginAction` export | Medium | Rename to `LoginPage.jsx`; create separate `RegisterPage.jsx` |
| `ThreadItem.jsx` imports `lucide-react` without it in deps | Medium | Add `lucide-react` to package.json |
| `Home.jsx` is a stub — needs full rebuild | High | Replace with ThreadInput + CategoryFilter + ThreadList |
| `App.jsx` has unused `useState(0)` counter | Low | Remove in refactor |
| No `DESIGN.md` means inconsistent styling | High | Create `DESIGN.md` first, enforce in all components |
| DaisyUI v5 may have breaking changes from v4 | Medium | Verify `@plugin "daisyui"` syntax; check DaisyUI 5 docs |
| Tailwind CSS v4 uses `@import "tailwindcss"` not `@tailwind` | Low | Already correct in `App.css` |

---

## 10. Phase 2 (Deferred — NOT in this plan)

- Redux integration for auth state (login/logout)
- API calls via `axiosInstance`
- Real data fetching instead of mock data
- Comment system on ThreadDetail
- User registration API integration
- Route guards / protected routes
- Search and filtering logic

---

*Plan created: 2026-09-25. All changes are UI-only. No API or Redux integration in this pass.*
