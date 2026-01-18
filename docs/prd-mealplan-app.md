# Product Requirements Document
## Minimalist Recipe & Meal Planning App

**Document Version:** 1.0  
**Date:** 17 January 2026  
**Status:** Execution-Ready  
**Platform:** Web (PWA) → iOS Native (Future)

---

# 1. Product Overview

## 1.1 Problem Statement

Home cooks waste significant cognitive effort on meal planning. The friction points are:

1. **Scattered recipes** — saved across bookmarks, screenshots, cookbooks, and memory
2. **Manual list creation** — writing shopping lists by hand, often forgetting ingredients
3. **Inefficient shopping** — wandering supermarket aisles without logical grouping
4. **No quantity aggregation** — buying duplicates or wrong amounts when cooking multiple recipes
5. **Pantry blindness** — purchasing items already at home

Existing solutions (Paprika, Mealime, Whisk) are either bloated with features, paywalled, or optimised for recipe discovery rather than planning efficiency.

## 1.2 Product Vision

A minimal, fast, offline-capable web app that reduces meal planning from a 30-minute weekly chore to a 5-minute task.

**One sentence:** Plan your week's meals, get one smart shopping list.

## 1.3 Core Value Proposition

| User Problem | Product Solution |
|--------------|------------------|
| Recipes scattered everywhere | Single, searchable recipe library |
| Manually writing shopping lists | Auto-generated from meal plan |
| Buying wrong quantities | Aggregated ingredient totals across recipes |
| Buying items already owned | Pantry subtraction |
| Inefficient in-store navigation | Aisle-grouped shopping list |

## 1.4 Target Users

| Segment | Description | Primary Need |
|---------|-------------|--------------|
| **Home Cooks** | Cook 3–5 times/week, varied skill levels | Reduce planning friction |
| **Meal Preppers** | Batch cook weekly, optimise for efficiency | Accurate quantities, consolidated lists |
| **Busy Professionals** | Limited time, value speed over variety | Fast planning, minimal decisions |
| **Households** | Cooking for 2–6 people | Scaling, nothing forgotten |

**Out of scope for v1:** Professional chefs, catering businesses, dietary-restricted users requiring advanced filtering.

## 1.5 Success Metrics (v1)

| Metric | Target | Rationale |
|--------|--------|-----------|
| Weekly active users | 500 | Validates core demand |
| Recipes added per user | ≥5 | Engagement signal |
| Meal plans created per user/week | ≥1 | Core loop activation |
| Shopping list completion rate | ≥60% | Utility validation |
| Time from install to first meal plan | <3 minutes | Onboarding friction check |

---

# 2. User Personas & Jobs-to-be-Done

## 2.1 Persona: Sarah (Home Cook)

**Demographics:** 34, marketing manager, lives with partner, cooks 4x/week  
**Tech comfort:** High (iPhone, laptop daily)  
**Current behaviour:** Screenshots recipes from Instagram, writes shopping list on phone notes, forgets items weekly

**Jobs-to-be-Done:**
- When I find a recipe I like, I want to save it somewhere I'll actually find it again
- When planning the week, I want to quickly assign meals without switching between apps
- When shopping, I want a list that doesn't make me backtrack through the store

**Frustrations:**
- "I have 200 saved posts on Instagram and can never find the one I want"
- "I always forget something and have to go back"
- "I buy garlic every week even though I have 6 bulbs at home"

## 2.2 Persona: Marcus (Meal Prepper)

**Demographics:** 28, software engineer, lives alone, preps all meals on Sunday  
**Tech comfort:** Very high  
**Current behaviour:** Spreadsheet with recipes, manually calculates quantities for 5-day prep

**Jobs-to-be-Done:**
- When I plan my prep, I want exact quantities for my target servings
- When I shop, I want zero ambiguity on amounts
- When I cook, I want step-by-step instructions visible hands-free

**Frustrations:**
- "Scaling recipes manually is error-prone"
- "I want grams, not 'a handful of spinach'"
- "Most apps assume you're cooking one meal at a time"

## 2.3 Persona: Elena (Busy Professional)

**Demographics:** 41, solicitor, two children, cooks 3x/week, partner cooks 2x  
**Tech comfort:** Medium  
**Current behaviour:** Rotates same 10 meals, shops without list, impulse buys

**Jobs-to-be-Done:**
- When I have 5 minutes on Sunday, I want to plan the whole week
- When I'm in Tesco at 6pm, I want to get out fast
- When I cook, I want recipes I already know work

**Frustrations:**
- "I don't have time to browse recipes"
- "I forget what we decided to cook by Wednesday"
- "The kids won't eat half of what I make"

---

# 3. User Stories & Key Workflows

## 3.1 User Stories (Prioritised)

### P0 — Must Have for Launch

| ID | Story | Acceptance Criteria |
|----|-------|---------------------|
| US-01 | As a user, I can view all my recipes in a scrollable list | Recipes display with name, cuisine, key ingredients |
| US-02 | As a user, I can filter recipes by cuisine, meal type, and ingredients | Filters apply instantly, results update |
| US-03 | As a user, I can view full recipe details including instructions | All fields display: ingredients, steps, time, temperature |
| US-04 | As a user, I can add a recipe to my weekly meal plan | Recipe appears in meal plan with correct day/slot |
| US-05 | As a user, I can view my weekly meal plan | Shows Mon–Sun with breakfast/lunch/dinner slots |
| US-06 | As a user, I can see an aggregated shopping list from my meal plan | Ingredients summed correctly across recipes |
| US-07 | As a user, I can mark ingredients I already have (pantry) | Pantry items subtracted from shopping list |
| US-08 | As a user, I can view shopping list grouped by supermarket aisle | Logical groupings: produce, dairy, meat, etc. |
| US-09 | As a user, I can check off items while shopping | Checked items visually distinct, persist until cleared |
| US-10 | As a user, I can add my own recipes | Form captures all required fields |
| US-11 | As a user, I can adjust serving size and see quantities update | Linear scaling, display updates immediately |
| US-12 | As a user, I can set my household size | Global multiplier applied to all recipes in plan |
| US-13 | As a user, I can use the app offline | Recipes, meal plan, shopping list available without connection |

### P1 — Should Have

| ID | Story | Acceptance Criteria |
|----|-------|---------------------|
| US-14 | As a user, I can search recipes by name | Search is fast, partial matches work |
| US-15 | As a user, I can edit my own recipes | All fields editable, changes persist |
| US-16 | As a user, I can delete recipes | Confirmation required, removes from plan if assigned |
| US-17 | As a user, I can clear my weekly meal plan | One action resets all slots |
| US-18 | As a user, I can view past meal plans | Archive accessible, read-only |
| US-19 | As a user, I can switch between metric and imperial units | Setting persists, all displays update |
| US-20 | As a user, I can export my data as JSON | Downloads complete recipe library and current plan |

### P2 — Nice to Have (Defer if needed)

| ID | Story | Acceptance Criteria |
|----|-------|---------------------|
| US-21 | As a user, I can install the app to my home screen (PWA) | Manifest configured, install prompt works |
| US-22 | As a user, I can duplicate a recipe | Creates copy with "(Copy)" suffix |
| US-23 | As a user, I can reorder shopping list items manually | Drag-and-drop within aisles |

## 3.2 Key Workflows

### Workflow 1: Weekly Meal Planning (Primary)

```
1. User opens app → lands on Recipes page
2. User browses/filters recipes
3. User taps recipe → views detail page
4. User taps "Add to Meal Plan" → selects day + slot
5. User repeats for desired meals
6. User navigates to Meal Plan page → reviews week
7. User taps "Generate Shopping List"
8. User reviews list → marks pantry items
9. User goes shopping with aisle-sorted list
10. User checks off items in store
```

### Workflow 2: Adding a New Recipe

```
1. User taps "Add Recipe" button
2. User enters: name, cuisine, meal type, servings
3. User adds ingredients (name, quantity, unit, aisle category)
4. User adds cooking steps (ordered list)
5. User adds optional: prep time, cook time, oven temp, notes
6. User taps "Save"
7. Recipe appears in library
```

### Workflow 3: In-Store Shopping

```
1. User opens app (potentially offline)
2. User navigates to Shopping List
3. List displays grouped by aisle
4. User walks store, checks off items
5. Checked items move to bottom or fade
6. User completes shop → optionally clears list
```

---

# 4. Functional Requirements

## 4.1 Recipe Browsing & Filtering

### 4.1.1 Recipes Overview Page

| Requirement | Detail |
|-------------|--------|
| Layout | Single-column scrollable list (mobile), grid optional (desktop) |
| Recipe card content | Name, cuisine tag, meal type tag, 3 key ingredients preview |
| Default sort | Alphabetical by name |
| Sort options | A–Z, Z–A, Recently added, Cuisine |
| Empty state | Prompt to add first recipe or browse seeded recipes |

### 4.1.2 Filtering

| Filter | Type | Options |
|--------|------|---------|
| Cuisine | Multi-select chips | Italian, Mexican, Asian, Indian, British, Mediterranean, American, Other |
| Meal type | Multi-select chips | Breakfast, Lunch, Dinner, Snack, Dessert |
| Ingredients | Text search | Matches recipes containing ingredient |
| Food type | Multi-select chips | Vegetarian, Meat, Seafood, Poultry |

**Behaviour:**
- Filters are additive (AND logic within category, OR across categories)
- Active filters shown as removable chips
- Filter state persists during session
- "Clear all" resets filters

### 4.1.3 Search

| Requirement | Detail |
|-------------|--------|
| Scope | Recipe name only (v1) |
| Matching | Case-insensitive, partial match |
| Debounce | 200ms |
| Minimum characters | 2 |

## 4.2 Recipe Detail Display

### 4.2.1 Page Structure

| Section | Content |
|---------|---------|
| Header | Recipe name, cuisine, meal type, food type |
| Meta | Prep time, cook time, total time, servings (adjustable) |
| Ingredients | List with quantities, units, scaling applied |
| Instructions | Numbered steps, full text |
| Notes | Optional freeform text (tips, substitutions) |
| Actions | "Add to Meal Plan" CTA, Edit, Delete |

### 4.2.2 Serving Adjustment

| Requirement | Detail |
|-------------|--------|
| Input | Stepper (−/+) or direct number entry |
| Range | 1–20 servings |
| Default | Recipe's original serving count |
| Scaling | Linear multiplication of all ingredient quantities |
| Display | Quantities update in real-time |
| Rounding | Smart rounding (0.5 → ½, 0.25 → ¼, else 1 decimal) |

### 4.2.3 Temperature Display

| Requirement | Detail |
|-------------|--------|
| Storage | Celsius (canonical) |
| Display | Celsius with Fahrenheit in parentheses |
| Example | "180°C (350°F)" |

## 4.3 Weekly Meal Planning

### 4.3.1 Meal Plan Structure

| Dimension | Value |
|-----------|-------|
| Time span | Fixed calendar week (Monday–Sunday) |
| Slots per day | 3 (Breakfast, Lunch, Dinner) |
| Recipes per slot | 1 (v1) |
| Total slots | 21 |

### 4.3.2 Meal Plan Page

| Element | Detail |
|---------|--------|
| Layout | 7-column grid (desktop), vertical scroll (mobile) |
| Day display | Day name + date |
| Slot display | Meal type label + assigned recipe (or empty) |
| Empty slot | "+" icon, tap to browse recipes |
| Assigned slot | Recipe name, tap to view detail or remove |
| Week navigation | Previous/Next week arrows |
| Current week indicator | Visual highlight on today |

### 4.3.3 Adding Recipe to Plan

| Step | Detail |
|------|--------|
| Trigger | "Add to Meal Plan" button on recipe detail |
| Modal | Day selector (Mon–Sun) + Slot selector (B/L/D) |
| Conflict handling | If slot occupied, prompt to replace |
| Confirmation | Toast notification "Added to [Day] [Slot]" |
| Serving count | Uses current adjusted serving count from detail page |

### 4.3.4 Household Size

| Requirement | Detail |
|-------------|--------|
| Setting location | Settings page |
| Range | 1–10 people |
| Default | 2 |
| Effect | Multiplies all recipe servings in meal plan |
| Interaction with per-recipe servings | Household × recipe servings = final portions |

## 4.4 Ingredient Aggregation

### 4.4.1 Aggregation Logic

```
For each unique (ingredient_name, unit) pair across all meal plan recipes:
    total_quantity = Σ (recipe_quantity × recipe_servings × household_size)
```

### 4.4.2 Ingredient Matching

| Rule | Example |
|------|---------|
| Exact name match required | "Tomatoes" ≠ "Cherry tomatoes" |
| Unit must match for aggregation | "500g chicken" + "2 chicken breasts" = separate items |
| Case-insensitive | "Garlic" = "garlic" |
| Whitespace normalised | "olive oil" = "olive  oil" |

### 4.4.3 Handling Ambiguity

| Scenario | Handling |
|----------|----------|
| Same ingredient, different units | Display separately (do not convert) |
| Similar ingredients | Display separately (user discretion) |
| "To taste" / "pinch" / no quantity | Display as single line item, not aggregated |

## 4.5 Pantry Subtraction Logic

### 4.5.1 Pantry Model

| Attribute | Detail |
|-----------|--------|
| Data stored | Ingredient name (string) |
| Quantity | Boolean only (have / don't have) |
| Persistence | Local storage, persists across sessions |

### 4.5.2 Subtraction Behaviour

| Scenario | Shopping List Display |
|----------|----------------------|
| Ingredient in pantry | Struck through, moved to "Already have" section |
| Ingredient not in pantry | Normal display in aisle group |
| Partial quantity (future) | Not supported in v1 |

### 4.5.3 Pantry Management

| Action | Location |
|--------|----------|
| Mark as "have" | Shopping list item → toggle |
| Mark as "have" | Dedicated Pantry page → add from known ingredients |
| Remove from pantry | Pantry page → toggle off |
| Clear pantry | Pantry page → "Clear all" with confirmation |

## 4.6 Shopping Aisle Sorting

### 4.6.1 Aisle Categories (Fixed for v1)

| Aisle | Example Ingredients |
|-------|---------------------|
| Produce | Tomatoes, lettuce, onions, garlic, herbs, lemons |
| Meat & Poultry | Chicken, beef, pork, lamb, mince |
| Seafood | Salmon, prawns, cod, mussels |
| Dairy & Eggs | Milk, cheese, butter, yoghurt, eggs |
| Bakery | Bread, rolls, tortillas, croissants |
| Dry Goods & Pasta | Rice, pasta, flour, sugar, lentils |
| Tinned & Jarred | Tinned tomatoes, beans, olives, passata |
| Condiments & Sauces | Soy sauce, olive oil, vinegar, mustard |
| Herbs & Spices | Cumin, paprika, oregano, cinnamon |
| Frozen | Frozen peas, ice cream, frozen berries |
| Beverages | Wine (cooking), stock, coconut milk |
| Other | Items not matching above categories |

### 4.6.2 Categorisation Logic

| Approach | Detail |
|----------|--------|
| Assignment | Each ingredient has an `aisle` property set at creation |
| Default | "Other" if unspecified |
| User override | Not in v1 |
| Seeded recipes | Pre-categorised |
| User recipes | User selects aisle when adding ingredient |

### 4.6.3 Shopping List Display

| Element | Detail |
|---------|--------|
| Grouping | Collapsible sections by aisle |
| Section order | Fixed (matches store flow: produce → meat → dairy → dry goods → frozen) |
| Item display | Ingredient name, total quantity, unit |
| Check-off | Tap item to toggle checked |
| Checked behaviour | Strike-through, move to bottom of section |
| Clear completed | Button to remove all checked items |

---

# 5. Non-Functional Requirements

## 5.1 Performance

| Metric | Target | Rationale |
|--------|--------|-----------|
| First Contentful Paint | <1.5s | Perceived speed |
| Time to Interactive | <3s | Usability threshold |
| Recipe list render (100 items) | <500ms | Smooth scrolling |
| Filter application | <100ms | Feels instant |
| Shopping list generation | <200ms | No perceived delay |
| Offline load time | <1s | Critical for in-store |

### 5.1.1 Optimisation Requirements

- Lazy load images (if present)
- Virtualised list for recipes >50
- Debounced search and filter inputs
- Service worker pre-caching for offline

## 5.2 Offline Support

| Feature | Offline Capability |
|---------|-------------------|
| View recipes | Full |
| View meal plan | Full |
| View shopping list | Full |
| Check off shopping items | Full (syncs when online) |
| Add new recipe | Full (syncs when online) |
| Edit recipe | Full (syncs when online) |
| Delete recipe | Full (syncs when online) |
| Sync to server | Requires connection |

### 5.2.1 Offline Architecture

| Component | Implementation |
|-----------|----------------|
| Data storage | IndexedDB (via Dexie.js) |
| Asset caching | Service Worker (Workbox) |
| Sync strategy | Optimistic local-first, background sync when online |
| Conflict resolution | Last-write-wins (acceptable for single-user v1) |

## 5.3 Accessibility

| Requirement | Standard | Detail |
|-------------|----------|--------|
| Keyboard navigation | WCAG 2.1 AA | All actions reachable via keyboard |
| Screen reader support | WCAG 2.1 AA | Semantic HTML, ARIA labels |
| Colour contrast | WCAG 2.1 AA | 4.5:1 minimum for text |
| Touch targets | 44×44px minimum | Mobile usability |
| Focus indicators | Visible | Not removed or hidden |
| Reduced motion | Respect `prefers-reduced-motion` | Disable animations if set |

### 5.3.1 Colour Contrast Validation

| Combination | Contrast Ratio | Pass/Fail |
|-------------|----------------|-----------|
| Olive Leaf (#53653f) on Ivory Mist (#faf3e1) | 5.2:1 | ✓ Pass (AA) |
| Olive Leaf (#53653f) on White (#ffffff) | 6.1:1 | ✓ Pass (AA) |
| Palm Leaf (#999664) on Ivory Mist (#faf3e1) | 2.4:1 | ✗ Fail — use for decorative only |
| Khaki Beige (#b6b19e) on Ivory Mist (#faf3e1) | 1.7:1 | ✗ Fail — use for borders only |

**Note:** Palm Leaf and Khaki Beige fail contrast requirements for text. Use only for decorative elements, borders, or non-essential UI.

## 5.4 Privacy & Data Storage

### 5.4.1 Data Handling

| Data Type | Storage Location | Encryption |
|-----------|------------------|------------|
| Recipes | IndexedDB (local) | None (client-side) |
| Meal plans | IndexedDB (local) | None |
| Pantry | IndexedDB (local) | None |
| Shopping list | IndexedDB (local) | None |
| Settings | localStorage | None |

### 5.4.2 Privacy Principles (v1)

| Principle | Implementation |
|-----------|----------------|
| No accounts required | App works fully without sign-up |
| No server storage (v1) | All data local to device |
| No analytics (v1) | No tracking scripts |
| No third-party data sharing | No external API calls |
| Data export | User can export all data as JSON |

### 5.4.3 Future Considerations (Out of Scope)

- Optional account for sync (requires privacy policy update)
- GDPR compliance for EU users (consent flows)
- Data deletion requests

## 5.5 Browser Support

| Browser | Version | Support Level |
|---------|---------|---------------|
| Safari (iOS) | 15.4+ | Full |
| Chrome (Android) | 90+ | Full |
| Chrome (Desktop) | 90+ | Full |
| Firefox | 90+ | Full |
| Edge | 90+ | Full |
| Safari (macOS) | 15.4+ | Full |

### 5.5.1 PWA Requirements

| Feature | Requirement |
|---------|-------------|
| Manifest | Valid `manifest.json` with icons, theme colour |
| Service Worker | Registered, handles offline |
| HTTPS | Required for PWA |
| Install prompt | Native prompt on supported browsers |
| iOS Add to Home Screen | Manual via Safari share menu |

---

# 6. UX / UI Principles

## 6.1 Design Philosophy

### 6.1.1 Core Principles

| Principle | Application |
|-----------|-------------|
| **Minimalism** | No decorative elements. Every pixel serves a function. |
| **Speed** | Interactions feel instant. No loading spinners for local data. |
| **Clarity** | One primary action per screen. No ambiguity. |
| **Offline-first** | Never show "no connection" errors for core features. |
| **Touch-optimised** | Large tap targets, swipe gestures where natural. |

### 6.1.2 Anti-Patterns to Avoid

| Anti-Pattern | Why |
|--------------|-----|
| Modals for primary content | Break navigation, poor accessibility |
| Infinite scroll without pagination | Disorienting, performance issues |
| Hamburger menus | Hide navigation, reduce discoverability |
| Skeleton loaders for local data | Feels slow when data is instant |
| Confirmation dialogs for reversible actions | Friction without value |

## 6.2 Colour System

### 6.2.1 Semantic Colour Mapping

| Semantic Role | Colour | Hex | Usage |
|---------------|--------|-----|-------|
| Background (primary) | Ivory Mist | #faf3e1 | Page backgrounds, cards |
| Background (secondary) | White | #ffffff | Input fields, modals |
| Border | Alabaster Grey | #d9d9d9 | Card borders, dividers |
| Text (primary) | Olive Leaf | #53653f | Headings, body text |
| Text (secondary) | Khaki Beige | #b6b19e | Metadata, timestamps (large size only) |
| Interactive (primary) | Olive Leaf | #53653f | Buttons, links, CTAs |
| Interactive (hover) | Olive Leaf @80% | #53653fcc | Hover states |
| Accent | Palm Leaf | #999664 | Tags, badges, decorative |
| Error | — | #c53030 | Validation errors (define) |
| Success | — | #276749 | Confirmations (define) |

### 6.2.2 Dark Mode

| Semantic Role | Light Mode | Dark Mode |
|---------------|------------|-----------|
| Background (primary) | #faf3e1 | #1a1a1a |
| Background (secondary) | #ffffff | #2d2d2d |
| Border | #d9d9d9 | #404040 |
| Text (primary) | #53653f | #e8e6e1 |
| Text (secondary) | #b6b19e | #a0a0a0 |
| Interactive (primary) | #53653f | #b6b19e |

## 6.3 Typography

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| H1 (Page title) | System | 28px | 700 | 1.2 |
| H2 (Section) | System | 22px | 600 | 1.3 |
| H3 (Card title) | System | 18px | 600 | 1.4 |
| Body | System | 16px | 400 | 1.5 |
| Small / Meta | System | 14px | 400 | 1.4 |
| Button | System | 16px | 600 | 1 |

**System font stack:**
```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
```

## 6.4 Navigation Structure

### 6.4.1 Information Architecture

```
├── Recipes (default landing)
│   ├── Recipe List (filterable)
│   └── Recipe Detail (dedicated page)
│       └── Add to Meal Plan (modal)
├── Meal Plan
│   ├── Week View
│   └── Generate Shopping List (action)
├── Shopping List
│   ├── Aisle-grouped items
│   └── Pantry toggle (inline)
├── Pantry
│   └── Ingredient list (toggleable)
└── Settings
    ├── Household size
    ├── Units (metric/imperial)
    ├── Dark mode toggle
    └── Export data
```

### 6.4.2 Navigation Pattern

| Device | Pattern | Implementation |
|--------|---------|----------------|
| Mobile | Bottom tab bar | 4 tabs: Recipes, Meal Plan, Shopping, Settings |
| Desktop | Left sidebar | Same 4 sections, always visible |

### 6.4.3 Navigation Rules

| Rule | Detail |
|------|--------|
| Persistent nav | Always visible, never hidden behind gestures |
| Active state | Current section highlighted |
| Deep linking | Each page has unique URL |
| Back navigation | Browser back button works correctly |
| No nested navigation | Maximum 2 levels deep |

## 6.5 Component Patterns

### 6.5.1 Recipe Card

```
┌─────────────────────────────────────┐
│ Recipe Name                         │
│ [Cuisine] • [Meal Type]             │
│ Tomatoes, Pasta, Garlic, +3 more    │
└─────────────────────────────────────┘
```

| Element | Style |
|---------|-------|
| Container | Ivory Mist bg, 1px Alabaster Grey border, 8px radius |
| Name | H3, Olive Leaf |
| Tags | Small, Palm Leaf text |
| Ingredients | Small, Olive Leaf, truncated |
| Tap area | Entire card |

### 6.5.2 Primary Button

| State | Style |
|-------|-------|
| Default | Olive Leaf bg, White text, 8px radius, 48px height |
| Hover | Olive Leaf @90% opacity |
| Active | Olive Leaf @80% opacity |
| Disabled | Alabaster Grey bg, Khaki Beige text |

### 6.5.3 Form Inputs

| State | Style |
|-------|-------|
| Default | White bg, Alabaster Grey border, 8px radius |
| Focus | Olive Leaf border (2px) |
| Error | Red border, error message below |
| Disabled | Ivory Mist bg |

## 6.6 Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | <640px | Single column, bottom nav |
| Tablet | 640–1024px | Two column where appropriate |
| Desktop | >1024px | Sidebar nav, multi-column content |

## 6.7 Landing Page

### 6.7.1 Purpose

The landing page serves as the public-facing marketing page to:
- Communicate the core value proposition
- Convert visitors to users via Google OAuth sign-in
- Explain the product's key features
- Build trust through clear, minimal design

### 6.7.2 Page Structure

| Section | Content |
|---------|---------|
| **Navigation** | Fixed header with logo, "Sign in with Google" button (top-right) |
| **Hero** | Main headline, subheadline explaining mise en place concept, primary CTA |
| **Problem Statement** | 3 cards highlighting user pain points (scattered recipes, manual lists, inefficient shopping) |
| **Features** | 6 feature cards with icons: Recipe Library, Weekly Planning, Smart Shopping Lists, Aisle Grouping, Pantry Subtraction, Offline Support |
| **How It Works** | 3-step visual guide: Add recipes → Plan week → Shop with confidence |
| **CTA Section** | Final conversion section with Google sign-in button |
| **Footer** | Logo, tagline, copyright |

### 6.7.3 Authentication

| Requirement | Detail |
|-------------|--------|
| Provider | Google OAuth 2.0 |
| Button placement | Navigation header (top-right), Hero CTA, Bottom CTA |
| Button style | White background, Google logo, "Sign in with Google" text |
| Environment variable | `VITE_GOOGLE_CLIENT_ID` |

### 6.7.4 Landing Page Component Styles

| Element | Style |
|---------|-------|
| Navigation | Fixed, Ivory Mist bg with blur, 16px height, Alabaster Grey bottom border |
| Hero headline | 48–60px, Olive Leaf, bold |
| Hero subheadline | Palm Leaf accent colour |
| Primary CTA | Olive Leaf bg, White text, 16px padding, rounded-lg |
| Secondary CTA | Olive Leaf 2px border, transparent bg |
| Feature cards | White bg, Alabaster Grey border, hover: Palm Leaf border + shadow |
| Step numbers | Olive Leaf bg, White text, 48px circular |
| CTA Section | Full-width Olive Leaf bg, White text |
| Footer | Ivory Mist bg, Alabaster Grey top border |

### 6.7.5 Responsive Behaviour

| Breakpoint | Layout Changes |
|------------|----------------|
| Mobile (<640px) | Stacked hero CTAs, single-column features, stacked footer |
| Tablet (640–1024px) | 2-column features grid |
| Desktop (>1024px) | 3-column features grid, horizontal footer |

---

# 7. Data Models

## 7.1 Entity Relationship Diagram (Conceptual)

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   Recipe    │───────│  Ingredient │───────│    Aisle    │
└─────────────┘  1:N  └─────────────┘  N:1  └─────────────┘
       │
       │ N:M
       ▼
┌─────────────┐       ┌─────────────┐
│  MealPlan   │───────│  MealSlot   │
└─────────────┘  1:N  └─────────────┘
       
┌─────────────┐       ┌─────────────┐
│   Pantry    │───────│ PantryItem  │
└─────────────┘  1:N  └─────────────┘
```

## 7.2 Recipe

```typescript
interface Recipe {
  id: string;                    // UUID
  name: string;                  // Required, max 100 chars
  cuisine: Cuisine;              // Enum
  mealType: MealType;            // Enum
  foodType: FoodType;            // Enum
  servings: number;              // Default serving count (1–20)
  prepTimeMinutes: number | null;
  cookTimeMinutes: number | null;
  ovenTempCelsius: number | null;
  ingredients: RecipeIngredient[];
  instructions: string[];        // Ordered steps
  notes: string | null;          // Freeform
  imageUrl: string | null;       // Optional
  isSeeded: boolean;             // True if pre-loaded, false if user-created
  createdAt: string;             // ISO 8601
  updatedAt: string;             // ISO 8601
}

type Cuisine = 
  | 'italian' 
  | 'mexican' 
  | 'asian' 
  | 'indian' 
  | 'british' 
  | 'mediterranean' 
  | 'american' 
  | 'other';

type MealType = 
  | 'breakfast' 
  | 'lunch' 
  | 'dinner' 
  | 'snack' 
  | 'dessert';

type FoodType = 
  | 'vegetarian' 
  | 'meat' 
  | 'poultry' 
  | 'seafood';
```

## 7.3 Ingredient

```typescript
interface RecipeIngredient {
  id: string;                    // UUID
  name: string;                  // Normalised, lowercase
  quantity: number | null;       // Null for "to taste"
  unit: Unit | null;             // Null for countable items
  aisle: Aisle;                  // Category for shopping
  notes: string | null;          // e.g., "finely chopped"
}

type Unit = 
  | 'g' 
  | 'kg' 
  | 'ml' 
  | 'l' 
  | 'tsp' 
  | 'tbsp' 
  | 'cup' 
  | 'piece' 
  | 'bunch' 
  | 'clove' 
  | 'slice'
  | 'can'
  | 'pack';

type Aisle = 
  | 'produce' 
  | 'meat-poultry' 
  | 'seafood' 
  | 'dairy-eggs' 
  | 'bakery' 
  | 'dry-goods' 
  | 'tinned-jarred' 
  | 'condiments' 
  | 'herbs-spices' 
  | 'frozen' 
  | 'beverages' 
  | 'other';
```

## 7.4 Meal Plan

```typescript
interface MealPlan {
  id: string;                    // UUID
  weekStartDate: string;         // ISO 8601 date (Monday)
  slots: MealSlot[];
  householdSize: number;         // From settings at time of creation
  createdAt: string;
  updatedAt: string;
}

interface MealSlot {
  id: string;
  dayOfWeek: DayOfWeek;
  mealType: SlotMealType;
  recipeId: string | null;       // Null if empty
  servings: number;              // Adjusted servings for this slot
}

type DayOfWeek = 
  | 'monday' 
  | 'tuesday' 
  | 'wednesday' 
  | 'thursday' 
  | 'friday' 
  | 'saturday' 
  | 'sunday';

type SlotMealType = 
  | 'breakfast' 
  | 'lunch' 
  | 'dinner';
```

## 7.5 Shopping List (Derived)

```typescript
interface ShoppingList {
  id: string;
  mealPlanId: string;
  generatedAt: string;
  items: ShoppingItem[];
}

interface ShoppingItem {
  id: string;
  ingredientName: string;        // Aggregation key
  totalQuantity: number | null;
  unit: Unit | null;
  aisle: Aisle;
  isChecked: boolean;
  inPantry: boolean;
  sourceRecipes: string[];       // Recipe IDs for traceability
}
```

## 7.6 Pantry

```typescript
interface PantryItem {
  id: string;
  ingredientName: string;        // Normalised, lowercase
  addedAt: string;
}
```

## 7.7 Settings

```typescript
interface UserSettings {
  householdSize: number;         // 1–10, default 2
  unitSystem: 'metric' | 'imperial';
  darkMode: boolean;
  lastExportDate: string | null;
}
```

## 7.8 Ingredient Normalisation Rules

| Rule | Implementation |
|------|----------------|
| Lowercase | All ingredient names stored lowercase |
| Trim whitespace | Leading/trailing removed |
| Single spaces | Multiple spaces collapsed |
| No pluralisation | Store singular form ("tomato" not "tomatoes") |
| Canonical names | Suggest from known list during input |

---

# 8. Architecture & Tech Stack

## 8.1 Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Client (PWA)                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   React     │  │   Zustand   │  │   React Query       │  │
│  │   (UI)      │  │   (State)   │  │   (Async State)     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
│                           │                                  │
│  ┌─────────────────────────────────────────────────────────┐│
│  │              Dexie.js (IndexedDB Wrapper)               ││
│  └─────────────────────────────────────────────────────────┘│
│                           │                                  │
│  ┌─────────────────────────────────────────────────────────┐│
│  │              Service Worker (Workbox)                   ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
                            │
                     (Future: Sync)
                            │
┌─────────────────────────────────────────────────────────────┐
│                    Vercel (Hosting)                         │
├─────────────────────────────────────────────────────────────┤
│  Static files only (no backend for v1)                      │
└─────────────────────────────────────────────────────────────┘
```

## 8.2 Tech Stack Decision Matrix

| Layer | Technology | Rationale | Alternatives Considered |
|-------|------------|-----------|------------------------|
| **Framework** | React 18 + TypeScript | Industry standard, large ecosystem, type safety | Vue (smaller ecosystem), Svelte (less hiring pool) |
| **Build tool** | Vite | Fastest DX, native ESM, simple config | Next.js (overkill for SPA), CRA (deprecated) |
| **Styling** | Tailwind CSS | Utility-first, consistent with minimal design, small bundle | CSS Modules (more boilerplate), Styled Components (runtime cost) |
| **State (UI)** | Zustand | Minimal API, no boilerplate, excellent TS support | Redux (overkill), Jotai (similar), Context (performance issues) |
| **State (Async)** | TanStack Query | Cache management, offline support, devtools | SWR (fewer features), manual (error-prone) |
| **Local DB** | Dexie.js | Best IndexedDB wrapper, reactive queries, excellent offline | localForage (no queries), raw IndexedDB (painful API) |
| **Offline** | Workbox | Google-maintained, handles edge cases, Vite plugin exists | Manual SW (complex), none (unacceptable) |
| **Routing** | React Router 6 | Standard, supports lazy loading | TanStack Router (newer, less stable) |
| **Forms** | React Hook Form + Zod | Performant, validation included, good TS support | Formik (heavier), manual (tedious) |
| **Icons** | Lucide React | Consistent style, tree-shakeable, MIT licensed | Heroicons (similar), FontAwesome (heavy) |
| **Hosting** | Vercel | Free tier sufficient, automatic preview deploys, edge network | Netlify (similar), Cloudflare Pages (similar) |

## 8.3 Project Structure

```
/
├── public/
│   ├── manifest.json
│   ├── favicon.ico
│   └── icons/
│       ├── icon-192.png
│       └── icon-512.png
├── src/
│   ├── main.tsx                 # Entry point
│   ├── App.tsx                  # Root component + routing
│   ├── components/
│   │   ├── ui/                  # Reusable primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── ...
│   │   ├── recipes/
│   │   │   ├── RecipeCard.tsx
│   │   │   ├── RecipeList.tsx
│   │   │   ├── RecipeFilters.tsx
│   │   │   └── RecipeForm.tsx
│   │   ├── meal-plan/
│   │   │   ├── MealPlanGrid.tsx
│   │   │   ├── MealSlot.tsx
│   │   │   └── WeekNavigation.tsx
│   │   ├── shopping/
│   │   │   ├── ShoppingList.tsx
│   │   │   ├── AisleGroup.tsx
│   │   │   └── ShoppingItem.tsx
│   │   └── layout/
│   │       ├── Navigation.tsx
│   │       ├── MobileNav.tsx
│   │       └── DesktopSidebar.tsx
│   ├── pages/
│   │   ├── RecipesPage.tsx
│   │   ├── RecipeDetailPage.tsx
│   │   ├── MealPlanPage.tsx
│   │   ├── ShoppingListPage.tsx
│   │   ├── PantryPage.tsx
│   │   └── SettingsPage.tsx
│   ├── stores/
│   │   ├── useRecipeStore.ts
│   │   ├── useMealPlanStore.ts
│   │   ├── usePantryStore.ts
│   │   └── useSettingsStore.ts
│   ├── db/
│   │   ├── database.ts          # Dexie instance
│   │   ├── recipes.ts           # Recipe table operations
│   │   ├── mealPlans.ts
│   │   ├── pantry.ts
│   │   └── seed.ts              # Seeded recipes
│   ├── hooks/
│   │   ├── useRecipes.ts        # React Query hooks
│   │   ├── useMealPlan.ts
│   │   ├── useShoppingList.ts
│   │   └── useOfflineStatus.ts
│   ├── utils/
│   │   ├── aggregateIngredients.ts
│   │   ├── scaleQuantity.ts
│   │   ├── unitConversion.ts
│   │   └── normaliseIngredient.ts
│   ├── types/
│   │   └── index.ts             # All TypeScript interfaces
│   ├── constants/
│   │   ├── aisles.ts
│   │   ├── cuisines.ts
│   │   └── units.ts
│   └── styles/
│       └── globals.css          # Tailwind imports + custom props
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── vercel.json
```

## 8.4 State Management Architecture

### 8.4.1 State Layers

| Layer | Tool | Scope | Persistence |
|-------|------|-------|-------------|
| Server/Persistent | Dexie (IndexedDB) | All recipes, plans, pantry | Survives refresh, persists offline |
| Async Cache | TanStack Query | Query results, loading states | In-memory, synced with Dexie |
| UI State | Zustand | Filters, current week, modals | In-memory, resets on refresh |
| Form State | React Hook Form | Current form values | Component-scoped |

### 8.4.2 Data Flow Example: Adding Recipe to Meal Plan

```
1. User clicks "Add to Meal Plan" (RecipeDetailPage)
2. Modal opens with day/slot selection (Zustand: modal state)
3. User selects Monday / Dinner → submits
4. useMealPlan hook → mutation → Dexie write
5. TanStack Query invalidates meal plan cache
6. MealPlanPage re-renders with new slot
7. Toast notification (Zustand: notifications state)
```

## 8.5 Offline Strategy

### 8.5.1 Service Worker Configuration

```typescript
// vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com/,
            handler: 'StaleWhileRevalidate',
          },
        ],
      },
      manifest: {
        name: 'Meal Planner',
        short_name: 'Meals',
        theme_color: '#53653f',
        background_color: '#faf3e1',
        display: 'standalone',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
});
```

### 8.5.2 IndexedDB Schema

```typescript
// src/db/database.ts
import Dexie, { Table } from 'dexie';

export class MealPlannerDB extends Dexie {
  recipes!: Table<Recipe>;
  mealPlans!: Table<MealPlan>;
  pantryItems!: Table<PantryItem>;

  constructor() {
    super('mealplanner');
    this.version(1).stores({
      recipes: 'id, name, cuisine, mealType, foodType, createdAt',
      mealPlans: 'id, weekStartDate',
      pantryItems: 'id, ingredientName',
    });
  }
}

export const db = new MealPlannerDB();
```

### 8.5.3 Offline Indicators

| Scenario | UI Treatment |
|----------|--------------|
| App loads offline | No indicator (works normally) |
| App goes offline during use | Subtle banner: "Offline — changes saved locally" |
| App reconnects | Banner dismisses automatically |
| Sync fails | Retry silently, surface error only after 3 failures |

## 8.6 Build & Deploy Pipeline

### 8.6.1 Vercel Configuration

```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "headers": [
    {
      "source": "/service-worker.js",
      "headers": [
        { "key": "Cache-Control", "value": "no-cache" }
      ]
    }
  ],
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### 8.6.2 CI/CD Flow

```
Push to main
    │
    ▼
Vercel auto-deploy
    │
    ├── Install dependencies
    ├── Run type check (tsc --noEmit)
    ├── Run linter (eslint)
    ├── Build (vite build)
    └── Deploy to production
    
Push to feature branch
    │
    ▼
Preview deployment (unique URL)
```

## 8.7 Performance Budget

| Metric | Budget | Enforcement |
|--------|--------|-------------|
| JavaScript (gzipped) | <100KB | Vite bundle analyzer |
| CSS (gzipped) | <20KB | Tailwind purge |
| Largest Contentful Paint | <2.5s | Lighthouse CI |
| First Input Delay | <100ms | Lighthouse CI |
| Cumulative Layout Shift | <0.1 | Lighthouse CI |

---

# 9. Apple App Store Delivery (Future)

## 9.1 Path to Native iOS

While v1 is web-first, the architecture supports a clear migration path to native iOS when justified.

### 9.1.1 When to Build Native

| Signal | Threshold | Action |
|--------|-----------|--------|
| PWA installs | >1,000 | Consider native |
| iOS-specific feature requests | >20% of feedback | Evaluate native features needed |
| Offline complaints | >10% of feedback | Native offline is superior |
| Revenue opportunity | Subscription model validated | Native enables IAP |

### 9.1.2 Native vs Cross-Platform (Future Decision)

| Option | Pros | Cons | Recommendation |
|--------|------|------|----------------|
| **SwiftUI** | Best iOS UX, native offline, full ecosystem | iOS only, Swift learning curve | Best for iOS-first |
| **React Native** | Reuse web knowledge, Android support | Worse offline, bridge overhead | Acceptable if Android needed |
| **Capacitor** | Wrap existing PWA | Worst of both worlds | Not recommended |

### 9.1.3 Data Migration Strategy

Since v1 uses IndexedDB (browser-only), native app requires:

1. **Export flow:** User exports JSON from PWA
2. **Import flow:** Native app imports JSON
3. **Future:** Cloud sync layer (Supabase/CloudKit) enables seamless migration

## 9.2 Xcode Setup (When Ready)

### 9.2.1 Project Configuration

```
1. Create new Xcode project → iOS App → SwiftUI
2. Set deployment target: iOS 15.0+
3. Configure signing: Personal Team (development) → Apple Developer Program (release)
4. Add capabilities: N/A for v1 (no push, no HealthKit, no CloudKit)
```

### 9.2.2 App Store Submission Checklist

| Requirement | Detail |
|-------------|--------|
| App name | Must be unique, check availability |
| Bundle ID | com.yourname.mealplanner |
| App icon | 1024×1024 + all required sizes |
| Screenshots | iPhone 6.7", 6.5", 5.5"; iPad 12.9" |
| Privacy policy URL | Required, must be public |
| Support URL | Required |
| Age rating | 4+ (no objectionable content) |
| App Review | ~24–48 hours typical |

### 9.2.3 Common Rejection Reasons to Avoid

| Reason | Prevention |
|--------|------------|
| Incomplete metadata | Fill every field in App Store Connect |
| Broken links | Test all URLs before submission |
| Crashes on launch | Test on real devices, not just simulator |
| Placeholder content | Remove all "Lorem ipsum" |
| Login required without demo | v1 has no login, not applicable |
| Guideline 4.2 (minimum functionality) | Ensure clear value beyond a website |

---

# 10. Edge Cases & Error States

## 10.1 Recipe Management

| Scenario | Handling |
|----------|----------|
| Delete recipe that's in meal plan | Prompt: "This recipe is in your meal plan. Remove from plan and delete?" |
| Edit recipe that's in meal plan | Update reflects in meal plan and shopping list |
| Duplicate ingredient names in recipe | Prevent at input time, show validation error |
| Recipe with 0 ingredients | Allow (edge case: "Order pizza" might be valid) |
| Recipe with no instructions | Allow |
| Extremely long recipe name | Truncate display at 50 chars with ellipsis |

## 10.2 Meal Planning

| Scenario | Handling |
|----------|----------|
| Same recipe added to multiple slots | Allowed, quantities aggregate correctly |
| Remove recipe from plan while shopping | Shopping list regenerates, warn if items checked |
| Change household size mid-week | Recalculate shopping list, warn user |
| View past week with deleted recipes | Show "[Deleted recipe]" placeholder |
| No recipes in meal plan | Empty state: "Add recipes to start planning" |

## 10.3 Shopping List

| Scenario | Handling |
|----------|----------|
| Ingredient with null quantity | Display as "Olive oil (to taste)" |
| Zero total after pantry subtraction | Hide item (already have enough) |
| Fractional quantities | Display fractions (½, ¼) for common values |
| Extremely long shopping list | Virtualised scroll, performance maintained |
| All items checked off | Show "Shopping complete!" state |
| Regenerate list while shopping | Warn: "This will reset checked items. Continue?" |

## 10.4 Pantry

| Scenario | Handling |
|----------|----------|
| Add ingredient not in any recipe | Allowed (future-proofing) |
| Case mismatch (Tomato vs tomato) | Normalise to lowercase |
| Clear pantry | Require confirmation |
| Pantry item matches partial ingredient | Exact match only (no fuzzy matching) |

## 10.5 Offline States

| Scenario | Handling |
|----------|----------|
| First visit with no connection | Show seeded recipes (bundled in app) |
| Add recipe offline | Save to IndexedDB, no sync needed (v1) |
| PWA cache cleared by iOS | App reloads from network, data persists in IndexedDB |
| IndexedDB full | Extremely unlikely (<50MB usage), show error if occurs |

## 10.6 Form Validation

| Field | Validation | Error Message |
|-------|------------|---------------|
| Recipe name | Required, 1–100 chars | "Recipe name is required" / "Name too long" |
| Servings | Required, 1–20 | "Enter servings between 1 and 20" |
| Ingredient name | Required, 1–50 chars | "Ingredient name is required" |
| Quantity | Optional, 0–10000 | "Enter a valid quantity" |
| Instructions | At least 1 step | "Add at least one instruction step" |

---

# 11. Future Enhancements (Out of Scope for v1)

## 11.1 Confirmed Out of Scope

| Feature | Rationale for Exclusion |
|---------|------------------------|
| User accounts | Local-first validates product before adding complexity |
| Multi-device sync | Requires backend, authentication |
| Social/sharing | Distraction from core utility |
| AI recipe generation | Scope creep, separate product |
| Grocery delivery integration | Partnership complexity, regional dependency |
| Nutritional information | Data quality issues, maintenance burden |
| Barcode scanning | Native-only feature, scope creep |
| Dietary filters | Requires comprehensive data model |
| Recipe import from URL | Legal issues, scraping complexity |
| Cost estimation / budgeting | Price data is hard to maintain |
| Cooking timers | Better handled by OS timer |
| Video recipes | Storage, bandwidth, complexity |
| Multiple meal plans | Core loop must validate first |
| Ingredient substitutions | AI/ML feature, v2+ |
| Custom aisle ordering | Power user feature, v2 |

## 11.2 Future Roadmap (If v1 Succeeds)

### v1.1 — Quick Wins
- Recipe search by ingredient (expand from name-only)
- Duplicate recipe feature
- Manual shopping list item add
- Recipe image upload

### v1.2 — Polish
- Imperial unit support (settings toggle)
- Recipe categories (user-defined tags)
- Week template (repeat last week's plan)
- Print shopping list

### v2.0 — Growth Features
- User accounts (email/password)
- Cloud sync (Supabase)
- Household sharing
- Recipe public sharing (URL)

### v3.0 — Monetisation
- Subscription tier
- Advanced filters (dietary, nutrition)
- Meal plan suggestions
- Grocery store integrations

---

# 12. Implementation Timeline

## 12.1 Phase Breakdown (10 Weeks)

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| **1. Setup** | Week 1 | Project scaffold, routing, Tailwind config, colour system, component library |
| **2. Data Layer** | Week 2 | Dexie setup, TypeScript types, seed data import, basic CRUD |
| **3. Recipes** | Weeks 3–4 | Recipe list, filters, detail page, add/edit forms |
| **4. Meal Plan** | Weeks 5–6 | Week grid, slot management, recipe assignment, navigation |
| **5. Shopping** | Week 7 | Aggregation logic, aisle grouping, check-off, pantry integration |
| **6. Offline** | Week 8 | Service worker, manifest, install prompt, offline testing |
| **7. Polish** | Week 9 | Settings, dark mode, export, edge cases, accessibility |
| **8. Launch** | Week 10 | Performance audit, Vercel production deploy, soft launch |

## 12.2 Key Milestones

| Week | Milestone | Success Criteria |
|------|-----------|------------------|
| 2 | Data layer complete | Recipes CRUD works in IndexedDB |
| 4 | Recipe MVP | Can browse, filter, view, add recipes |
| 6 | Planning MVP | Can create meal plan and see aggregated list |
| 8 | Offline MVP | App works fully without network |
| 10 | Public launch | Deployed, shareable URL |

---

# 13. Appendices

## Appendix A: Seeded Recipe Schema Example

```json
{
  "id": "seed-001",
  "name": "Spaghetti Bolognese",
  "cuisine": "italian",
  "mealType": "dinner",
  "foodType": "meat",
  "servings": 4,
  "prepTimeMinutes": 15,
  "cookTimeMinutes": 45,
  "ovenTempCelsius": null,
  "ingredients": [
    { "id": "i-001", "name": "spaghetti", "quantity": 400, "unit": "g", "aisle": "dry-goods", "notes": null },
    { "id": "i-002", "name": "beef mince", "quantity": 500, "unit": "g", "aisle": "meat-poultry", "notes": "lean" },
    { "id": "i-003", "name": "tinned tomatoes", "quantity": 2, "unit": "can", "aisle": "tinned-jarred", "notes": "400g cans" },
    { "id": "i-004", "name": "onion", "quantity": 1, "unit": "piece", "aisle": "produce", "notes": "diced" },
    { "id": "i-005", "name": "garlic", "quantity": 3, "unit": "clove", "aisle": "produce", "notes": "minced" },
    { "id": "i-006", "name": "olive oil", "quantity": 2, "unit": "tbsp", "aisle": "condiments", "notes": null },
    { "id": "i-007", "name": "oregano", "quantity": 1, "unit": "tsp", "aisle": "herbs-spices", "notes": "dried" },
    { "id": "i-008", "name": "salt", "quantity": null, "unit": null, "aisle": "herbs-spices", "notes": "to taste" }
  ],
  "instructions": [
    "Bring a large pot of salted water to boil.",
    "Heat olive oil in a large pan over medium heat.",
    "Add onion and cook until softened, about 5 minutes.",
    "Add garlic and cook for 1 minute.",
    "Add beef mince and cook until browned, breaking up with a spoon.",
    "Add tinned tomatoes and oregano. Stir well.",
    "Reduce heat and simmer for 30 minutes, stirring occasionally.",
    "Cook spaghetti according to packet instructions.",
    "Drain pasta and serve topped with bolognese sauce."
  ],
  "notes": "Add a splash of red wine for extra depth.",
  "imageUrl": null,
  "isSeeded": true,
  "createdAt": "2026-01-01T00:00:00Z",
  "updatedAt": "2026-01-01T00:00:00Z"
}
```

## Appendix B: Aisle Mapping Reference

| Aisle Key | Display Name | Common Ingredients |
|-----------|--------------|-------------------|
| `produce` | Produce | Tomatoes, onions, garlic, lettuce, peppers, herbs (fresh), lemons, limes, potatoes, carrots |
| `meat-poultry` | Meat & Poultry | Chicken breast, beef mince, pork chops, lamb, bacon, sausages |
| `seafood` | Seafood | Salmon, prawns, cod, tuna, mussels |
| `dairy-eggs` | Dairy & Eggs | Milk, cheese, butter, yoghurt, cream, eggs |
| `bakery` | Bakery | Bread, rolls, tortillas, pitta, croissants |
| `dry-goods` | Dry Goods & Pasta | Pasta, rice, flour, sugar, oats, lentils, beans (dried) |
| `tinned-jarred` | Tinned & Jarred | Tinned tomatoes, beans (tinned), olives, passata, coconut milk |
| `condiments` | Condiments & Oils | Olive oil, soy sauce, vinegar, mustard, ketchup, mayonnaise |
| `herbs-spices` | Herbs & Spices | Salt, pepper, cumin, paprika, oregano, basil (dried), cinnamon |
| `frozen` | Frozen | Frozen peas, frozen berries, ice cream, frozen chips |
| `beverages` | Beverages | Wine (cooking), stock, juice |
| `other` | Other | Items not matching above |

## Appendix C: Unit Conversion Reference (v2)

| Metric | Imperial | Notes |
|--------|----------|-------|
| 1 g | 0.035 oz | Round to nearest 0.5 oz |
| 100 g | 3.5 oz | |
| 1 kg | 2.2 lb | |
| 1 ml | 0.034 fl oz | |
| 100 ml | 3.4 fl oz | |
| 1 l | 33.8 fl oz | Or 4.2 cups |
| 1 tsp | 1 tsp | No conversion needed |
| 1 tbsp | 1 tbsp | No conversion needed |
| 1 cup | 1 cup | No conversion needed |

---

# Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 17 Jan 2026 | — | Initial release |

---

**End of Document**
