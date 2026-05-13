# React Project Refactoring Report
**Dream Campus Frontend**  
Generated: 20 April 2026

---

## 1. FILE INVENTORY & METRICS

### Core App Files
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/App.jsx` | 24 | ✅ Good | None - clean setup |

### Router Files (2 files)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/router/index.jsx` | 97 | ⚠️ Medium | Long file, ASCII separators, needs organization |
| `src/router/ProtectedRoute.jsx` | 17 | ✅ Good | Clean component |

### Store/State Files (1 file)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/store/authStore.js` | 53 | ⚠️ Medium | Could use better organization, mixed concerns |

### Utils/Helpers (1 file)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/utils/index.js` | 100+ | 🔴 Critical | Massive file, mixed concerns, needs splitting |

### Hooks (1 file)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/hooks/index.js` | 200+ | 🔴 Critical | **Too large**, multiple concerns, poor organization |

### API Files (4 files)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/api/axios.js` | 42 | ✅ Good | Well-structured interceptors |
| `src/api/auth.api.js` | 25 | ✅ Good | Clean, follows pattern |
| `src/api/tickets.api.js` | 28 | ✅ Good | Clean, follows pattern |
| `src/api/reports.api.js` | 21 | ✅ Good | Clean, follows pattern |

### Components - Shared (4 files)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/components/shared/Header.jsx` | 150 | ⚠️ Medium | Long component, inline styles, should extract |
| `src/components/shared/Layouts.jsx` | 30 | ✅ Good | Clean, minimal |
| `src/components/shared/Sidebar.jsx` | 85 | ⚠️ Medium | Inline navigation data, should externalize |
| `src/components/shared/UI.jsx` | 130 | ⚠️ Medium | Many components exported, should organize |

### Components - Tickets (1 file)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/components/tickets/NewTicketModal.jsx` | 110 | ⚠️ Medium | Modal form could be more modular |

### Pages - Auth (2 files)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/pages/auth/LoginPage.jsx` | 130 | ⚠️ Medium | Decorative dots inline, form could be extracted |
| `src/pages/auth/ForgotPasswordPage.jsx` | 95 | ⚠️ Medium | Similar form patterns to LoginPage |

### Pages - Guest (1 file)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/pages/guest/TrackTicketPage.jsx` | 115 | ⚠️ Medium | Long page, inline components |

### Pages - Error (2 files)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/pages/NotFoundPage.jsx` | 25 | ✅ Good | Clean error page |
| `src/pages/ForbiddenPage.jsx` | 25 | ✅ Good | Clean error page |

### Pages - Staff (4 files)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/pages/staff/DashboardPage.jsx` | 105 | ⚠️ Medium | Long component, status filter inline |
| `src/pages/staff/TicketsPage.jsx` | 70 | ⚠️ Medium | Export named & default (confusing) |
| `src/pages/staff/TicketDetailPage.jsx` | 155 | 🔴 Critical | **Very long**, multiple concerns, should split |
| `src/pages/staff/ProfilePage.jsx` | 45 | ✅ Good | Clean component |

### Pages - Management (4 files)
| File | Lines | Status | Issues |
|------|-------|--------|--------|
| `src/pages/management/OverviewPage.jsx` | 95 | ⚠️ Medium | Inline Row component, calculations inline |
| `src/pages/management/ReportsPage.jsx` | 10 | ✅ Good | Placeholder, clean |
| `src/pages/management/CampusDetailPage.jsx` | 18 | ✅ Good | Placeholder, clean |
| `src/pages/management/UsersPage.jsx` | 10 | ✅ Good | Placeholder, clean |

**Total Lines of Code: ~1,500 lines across 28 files**

---

## 2. IDENTIFIED PATTERNS & ANTI-PATTERNS

### ✅ GOOD PATTERNS
1. **API Layer Abstraction** - All API calls centralized in `/api/` with axios interceptor
2. **Custom Hooks** - Use of `@tanstack/react-query` for server state, custom hooks for business logic
3. **Store Architecture** - Zustand for auth state with selectors
4. **Responsive Design** - Consistent Tailwind breakpoints
5. **Error Boundaries** - Protected routes with error pages
6. **Code Reusability** - Shared UI components (badges, inputs, cards)
7. **Consistent Naming** - Files follow pattern (Page, Hook, API)

### ⚠️ MEDIUM ISSUES
1. **Long Component Files** - Some pages are 100-155 lines (should be <80)
2. **Inline Constants** - Data arrays defined in components (e.g., STATUS_FILTERS, staffLinks)
3. **Mixed Concerns** - Pages doing too much (filtering, layout, business logic)
4. **Inline Styles** - Tailwind classes are very long in some files
5. **Inline Components** - Small helper components defined inside files instead of extracted

### 🔴 CRITICAL ISSUES
1. **`/hooks/index.js` is TOO LARGE (200+ lines)**
   - Combines useAuth, useTickets, useTicket, useServices, useRealtimeTickets, useRealtimeTicket
   - Should be split into 6+ separate files
   - Mixing real-time logic with query logic

2. **`/utils/index.js` is UNCLEAR (100+ lines)**
   - Combines utility functions, helpers, AND constants
   - Should split into: `utils/classname.js`, `utils/dates.js`, `utils/status.js`, `constants/index.js`
   - Too many concerns in one file

3. **`/pages/staff/TicketDetailPage.jsx` is TOO COMPLEX (155 lines)**
   - Contains: header, description, comments, comment form, sidebar, details
   - Should extract: CommentForm, TicketComments, TicketSidebar components

4. **Export Inconsistencies**
   - `TicketsPage.jsx` exports both `TicketsPage` function AND default
   - `ReportsPage.jsx` same issue
   - Creates confusion about what to import

---

## 3. COMMENTS TO REMOVE/IMPROVE

### Unnecessary Comments (ASCII Separators - Can be removed with proper structure)

1. **`src/router/index.jsx`** - Lines: ASCII comment separators
   ```javascript
   // ── Public ──────────────────────────────────────────────────
   // ── Auth ─────────────────────────────────────────────────────
   // ── Guest portal (role: guest) ────────────────────────────────
   // ── Staff (role: staff | management | admin) ──────────────────
   // ── Management (role: management | admin) ─────────────────────
   // ── Errors ────────────────────────────────────────────────────
   ```
   **Status:** Remove - Replace with route grouping or comments in config

2. **`src/store/authStore.js`** - Lines: ASCII separators
   ```javascript
   // ── Selector shortcuts ────────────────────────────────────────
   ```
   **Status:** Remove - Use better export organization

3. **`src/utils/index.js`** - Multiple ASCII separators
   - Line: `// ── Tailwind class merger ─────────────────────────────────────`
   - Line: `// ── Date helpers ──────────────────────────────────────────`
   - Line: `// ── Role-based dashboard routing ──────────────────────────────`
   - Line: `// ── Greeting by time of day ───────────────────────────────`
   - Line: `// ── Ticket status helpers ─────────────────────────────────`
   - Line: `// ── KSG constants ─────────────────────────────────────────`
   **Status:** Remove - Split into separate files, no comments needed

4. **`src/hooks/index.js`** - Multiple ASCII separators
   - Line: `// ─────────────────────────────────────────────────────────────`
   - Line: `// useAuth`
   - Line: `// useTickets`
   - Line: `// useTicket (single)`
   - Line: `// useServices`
   - Line: `// Real-time: Laravel Echo (WebSocket)`
   **Status:** Remove - Create separate files, comments become file context

5. **`src/api/axios.js`** - Lines: ASCII separators
   ```javascript
   // ── Attach JWT token to every request automatically ───────────
   // ── Handle auth errors globally ───────────────────────────────
   ```
   **Status:** Can keep - These explain interceptors (OK)

6. **`src/components/shared/UI.jsx`** - Multiple ASCII separators
   - Each component has a separator comment
   **Status:** Remove - Component names are self-documenting

7. **`src/pages/staff/TicketsPage.jsx`** - Line 1:
   ```javascript
   // ── TicketsPage ───────────────────────────────────────────────
   ```
   **Status:** Remove - File name is obvious

8. **`src/pages/management/ReportsPage.jsx`** - Line 1:
   ```javascript
   // ── ReportsPage ───────────────────────────────────────────────
   ```
   **Status:** Remove - File name is obvious

### Comments That Should Be Improved
- `// ignore */` in `src/hooks/index.js` logout catch - Add context why ignoring
- `// Token expired` - Good, keep
- Console.warn in axios - Consider structured logging

---

## 4. REACT BEST PRACTICES TO APPLY (from react.dev)

### 🔴 HIGH PRIORITY
1. **Extract Components Too Large**
   - TicketDetailPage should be broken into smaller components
   - Header.jsx is doing too much
   - Apply: "Keep Components Pure" and "Render as You Fetch"

2. **Avoid Inline Function Definitions in Render**
   - `NewTicketModal.jsx` has inline `onClick` handlers
   - Should use `useCallback` to prevent re-renders

3. **Separate State Logic**
   - Pages mixing UI state with business logic
   - Create custom hooks for complex state (e.g., ticket filters)

4. **Key Prop Usage**
   - All `.map()` rendering lists correctly use keys ✅

### ⚠️ MEDIUM PRIORITY
1. **Use Forward Refs Properly**
   - Already using `forwardRef` in UI.jsx - Good ✅
   - But inconsistent naming (e.g., `FloatingInput`)

2. **Conditional Rendering**
   - Some ternaries could be more explicit with early returns
   - Pages have nested ternaries that are hard to read

3. **Props Drilling**
   - Could reduce with Context API or compound component pattern
   - Not critical since tree is shallow

4. **Side Effects Organization**
   - `useRealtimeTickets` and `useRealtimeTicket` are properly isolated ✅
   - Consider `useEffect` cleanup is proper ✅

### ✅ ALREADY GOOD
- ✅ Proper hook rules (no hooks in conditions)
- ✅ Event handler naming (onSubmit, onClick, etc.)
- ✅ Fragment usage where appropriate
- ✅ Lazy loading considerations (routes are code-split ready)

---

## 5. STRUCTURE RECOMMENDATIONS

### A. CRITICAL REFACTORING: Split `/hooks/index.js`
**Current:** 200+ lines, 6 hooks + 2 real-time hooks  
**Target:** Split into individual files

```
src/hooks/
├── index.js          (export barrel)
├── useAuth.js        (login, register, logout)
├── useTickets.js     (list, create, update)
├── useTicket.js      (single ticket query)
├── useServices.js    (services/summaries)
├── useRealtimeTickets.js
├── useRealtimeTicket.js
└── useEcho.js        (shared Echo instance)
```

### B. CRITICAL REFACTORING: Split `/utils/index.js`
**Current:** 100+ lines, mixed concerns  
**Target:** Organize by domain

```
src/utils/
├── index.js          (barrel export)
├── classname.js      (cn() function)
├── dates.js          (formatDate, timeAgo, etc.)
└── string.js         (status labels)

src/constants/
├── index.js          (barrel export)
├── campuses.js       (CAMPUSES array)
├── departments.js    (DEPARTMENTS array)
├── tickets.js        (TICKET_PRIORITIES)
└── services.js       (SERVICES)
```

### C. MEDIUM REFACTORING: Split `/pages/staff/TicketDetailPage.jsx`
**Current:** 155 lines  
**Target:** Extract sub-components

```
src/pages/staff/
├── TicketDetailPage.jsx
src/components/tickets/
├── TicketHeader.jsx
├── TicketDescription.jsx
├── TicketComments.jsx
├── TicketCommentForm.jsx
├── TicketSidebar.jsx
└── TicketDetailsPanel.jsx
```

### D. MEDIUM REFACTORING: Extract Navigation Data
**Files affected:** `src/router/index.jsx`, `src/components/shared/Sidebar.jsx`

```
src/config/
├── routes.js         (route definitions)
└── navigation.js     (staffLinks, mgmtLinks)
```

### E. ORGANIZE `/pages/` Better
Keep structure but ensure consistency:

```
src/pages/
├── (auth)/          ← All auth-related
├── (guest)/         ← All guest portal
├── (staff)/         ← All staff portal
├── (management)/    ← All management
└── (errors)/        ← All error pages
```

### F. FORM LOGIC EXTRACTION
**Files affected:** LoginPage, ForgotPasswordPage, NewTicketModal

```
src/forms/
├── LoginForm.jsx
├── ForgotPasswordForm.jsx
└── NewTicketForm.jsx
```

---

## 6. REFACTORING PRIORITY ORDER

### Phase 1: CRITICAL (Do First)
**Impact: High | Effort: Medium | Reduces: Code bloat & duplication**

1. **Split `/hooks/index.js`** into individual files
   - Reduces main file from 200→40 lines
   - Makes testing easier
   - Clearer dependencies
   - Time: ~1 hour

2. **Split `/utils/index.js`** into organized folders
   - Reduces main file from 100→20 lines
   - Better discoverability
   - Separates concerns
   - Time: ~45 minutes

### Phase 2: HIGH (Do Second)
**Impact: High | Effort: High | Reduces: Complexity & cognitive load**

3. **Extract TicketDetailPage components**
   - Reduces file from 155→60 lines
   - Improves maintainability
   - Enables component reuse
   - Time: ~1.5 hours

4. **Remove ASCII separator comments**
   - Clean up all files
   - Improved readability
   - Professional appearance
   - Time: ~20 minutes

### Phase 3: MEDIUM (Do Third)
**Impact: Medium | Effort: Medium | Reduces: Prop drilling & repetition**

5. **Extract form components**
   - LoginForm, ForgotPasswordForm, NewTicketForm
   - DRY principle
   - Reusable form logic
   - Time: ~1 hour

6. **Externalize navigation & route config**
   - Router becomes cleaner
   - Sidebar data separate
   - Single source of truth
   - Time: ~30 minutes

7. **Add useCallback where needed**
   - NewTicketModal handlers
   - TrackTicketPage search
   - Prevent unnecessary re-renders
   - Time: ~30 minutes

### Phase 4: ENHANCEMENT (Optional)
**Impact: Low-Medium | Effort: Low | Reduces: Visual complexity**

8. **Extract inline components**
   - Detail() in multiple files
   - Row() in OverviewPage
   - SidebarLink in Sidebar
   - Time: ~45 minutes

9. **Organize components folder better**
   - Create subdirectories by feature
   - Move shared components appropriately
   - Time: ~30 minutes

10. **Add JSDoc comments** for complex functions
    - Replace ASCII separators with meaningful docs
    - Better IDE support
    - Time: ~1 hour

---

## 7. SPECIFIC FILE-BY-FILE RECOMMENDATIONS

### `src/hooks/index.js` 🔴 CRITICAL
**Current State:** 200+ lines, 8 exported functions, mixed concerns  
**Issues:**
- Too large for single file
- Real-time logic mixed with query logic
- Difficult to test individually
- Hard to find specific hook

**Action:** Split into 8 separate files (Priority #1)

---

### `src/utils/index.js` 🔴 CRITICAL
**Current State:** 100+ lines, 15+ exports, mixed concerns  
**Issues:**
- Combines utilities + constants
- Too many unrelated functions
- Difficult to tree-shake
- Makes imports unclear

**Action:** Split into organized structure (Priority #2)

---

### `src/pages/staff/TicketDetailPage.jsx` 🔴 CRITICAL
**Current State:** 155 lines, 5 major concerns  
**Issues:**
- Contains header, description, comments, form, sidebar
- Difficult to test
- Hard to reuse ticket sections elsewhere
- Too many DOM manipulations

**Action:** Extract 5-6 sub-components (Priority #3)

---

### `src/components/shared/Header.jsx` ⚠️ MEDIUM
**Current State:** 150 lines, complex conditional rendering  
**Issues:**
- Long component with many variants
- Logo/brand logic repeated
- Mobile/desktop logic intertwined
- Could extract HeaderNav, HeaderBrand, MobileMenu

**Action:** Extract HeaderNav, MobileMenu components

---

### `src/components/shared/UI.jsx` ⚠️ MEDIUM
**Current State:** 130 lines, 10 exported components  
**Issues:**
- Multiple unrelated components
- Hard to find specific component
- Could be organized by category

**Action:** Consider splitting by category or keep as component library (either is acceptable)

---

### `src/pages/auth/LoginPage.jsx` & `ForgotPasswordPage.jsx` ⚠️ MEDIUM
**Current State:** 130 & 95 lines respectively  
**Issues:**
- Similar form patterns
- Decorative elements mixed with logic
- Could share form wrapper component

**Action:** Extract form components and shared auth layout

---

### `src/router/index.jsx` ⚠️ MEDIUM
**Current State:** 97 lines with ASCII separators  
**Issues:**
- ASCII separators just visual noise
- Route config could be externalized
- Long import section

**Action:** Remove ASCII comments, optionally extract route config

---

### `src/store/authStore.js` ✅ GOOD
**Current State:** 53 lines, well-organized  
**Issues:** Minor - ASCII separators
**Action:** Remove ASCII comment on line 47

---

### `src/components/shared/Sidebar.jsx` ⚠️ MEDIUM
**Current State:** 85 lines, inline navigation  
**Issues:**
- staffLinks and mgmtLinks defined in component
- Should be in constants/config

**Action:** Extract navigation to separate file

---

### `src/pages/staff/TicketsPage.jsx` ⚠️ MEDIUM
**Current State:** 70 lines  
**Issues:**
- Mixed export (named + default) - confusing
- Should only export default

**Action:** Remove named export, keep default only

---

### `src/pages/management/OverviewPage.jsx` ⚠️ MEDIUM
**Current State:** 95 lines  
**Issues:**
- Row() component inline
- Calculations in render
- Could extract CampusSummaryCard

**Action:** Extract Row component, optionally extract card

---

### `src/api/*.js` ✅ EXCELLENT
All API files are well-organized and follow patterns correctly. No changes needed.

---

### `src/components/tickets/NewTicketModal.jsx` ⚠️ MEDIUM
**Current State:** 110 lines  
**Issues:**
- Could extract form fields into separate component
- Modal wrapper is repetitive pattern

**Action:** Consider extract TicketFormFields for reuse

---

---

## 8. REFACTORING CHECKLIST

### Before Starting
- [ ] Commit current state to git
- [ ] Run tests to establish baseline
- [ ] Create branch: `refactor/code-organization`

### Phase 1
- [ ] Split hooks/index.js into 8 files
  - [ ] hooks/useAuth.js
  - [ ] hooks/useTickets.js
  - [ ] hooks/useTicket.js
  - [ ] hooks/useServices.js
  - [ ] hooks/useRealtimeTickets.js
  - [ ] hooks/useRealtimeTicket.js
  - [ ] hooks/useEcho.js
  - [ ] hooks/index.js (barrel)
- [ ] Update all imports across project
- [ ] Test all pages work correctly

- [ ] Split utils/index.js into organized structure
  - [ ] utils/classname.js
  - [ ] utils/dates.js
  - [ ] utils/string.js
  - [ ] constants/campuses.js
  - [ ] constants/departments.js
  - [ ] constants/tickets.js
  - [ ] constants/services.js
  - [ ] Update all imports

### Phase 2
- [ ] Extract TicketDetailPage components
  - [ ] components/tickets/TicketHeader.jsx
  - [ ] components/tickets/TicketDescription.jsx
  - [ ] components/tickets/TicketComments.jsx
  - [ ] components/tickets/TicketCommentForm.jsx
  - [ ] components/tickets/TicketSidebar.jsx
- [ ] Remove ASCII separator comments from all files
- [ ] Update imports in TicketDetailPage
- [ ] Test TicketDetailPage works

### Phase 3
- [ ] Extract form components
- [ ] Externalize navigation config
- [ ] Add useCallback optimizations

### Phase 4
- [ ] Run full test suite
- [ ] Performance audit
- [ ] Code review

---

## 9. SUMMARY

| Metric | Current | Target | Impact |
|--------|---------|--------|--------|
| Largest file size | 200+ lines | <80 lines | Major readability improvement |
| Number of concerns per file | 3-5 | 1 | Much easier to test and maintain |
| Code duplication | Medium | Low | 10-15% less code |
| Import clarity | Unclear | Clear | Faster onboarding |
| ASCII comments | 20+ | 0 | Professional appearance |

**Estimated Total Refactoring Time: 6-8 hours**

---

## 10. NEXT STEPS

1. Review this report with the team
2. Prioritize which phases to tackle first
3. Create feature branches for each phase
4. Start with Phase 1 (Critical items)
5. Test thoroughly after each phase
6. Deploy incrementally

---

**Note:** This refactoring maintains all existing functionality while improving code organization, maintainability, and team velocity. No breaking changes to the UI or API integration.
