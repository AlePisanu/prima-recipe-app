# Recipe Recommender App Sample

A client-side React application that recommends recipes based on a two-step selection flow (area + ingredient).

---

## Features

- Two-step form with forward/backward navigation
- State preserved across steps
- Recipe recommendation from TheMealDB API
- Dynamic ingredient search (client-side filtering)
- Like / Dislike feedback saved in localStorage
- History view of past recommendations
- Loading, error and empty states

---

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Zustand for shared state
- React Router
- Vitest (basic testing)

---

## Prerequisites

- Node.js >= 20.x
- npm >= 10.x


## Getting Started

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173

---

## Project Structure
The project follows a feature-oriented structure:
- UI components focus on rendering only
- Custom hooks encapsulate data fetching and side effects
- Zustand is used for state that must persist across pages
- localStorage is used to persistent user feedback

## Key Decisions
### State Management
Zustand is used to store user selections (area and ingredient) so the state is preserved when navigating between steps and pages.

### Dynamic Search
Ingredients are fetched once and filtered client-side while typing. This keeps the UI responsive and avoids unnecessary API calls.

### Recommendation Logic
The app prioritizes recipes matching both area and ingredient. If no perfect match exists, it fallback to ingredient only matches.

## Testing

```bash
npm run test
```

Some representative tests are included, focusing on behavior rather than exhaustive coverage:
- unit tests for pure business and selection logic
- tests for utility functions used by hooks
- a basic component test covering dynamic search interaction

## Known Limitations
- No offline or mocked API mode
- No retry strategy for failed API calls
- Basic accessibility support (labels and simple keyboard interaction)
- Autocomplete component can be used with tab control, but not with key up-down
- No pagination or caching for API responses


## Author
Alessio Pisanu