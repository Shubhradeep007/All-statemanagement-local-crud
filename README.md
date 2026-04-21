# State Management Implementations

This project demonstrates 3 different state management approaches for a local CRUD todo app. You can switch between implementations using the buttons in the app.

## Implementations

### 1. React Query + useState (Original)
**Files:** `src/todo/Todo.tsx`, `src/todo/mutations.ts`, `src/api/api.tsx`

**Key Features:**
- React Query for server state (async operations)
- useState for local UI state
- Custom hooks for mutations
- Separation of concerns

**Pros:** Simple, performant, built-in React patterns
**Cons:** Multiple hooks for complex state

### 2. Redux Toolkit
**Files:** `src/store/redux/store.ts`, `src/store/redux/todoSlice.ts`, `src/todo/TodoRedux.tsx`

**Key Features:**
- Actions and reducers
- Async thunks for API calls
- DevTools support
- Immutable updates

**Pros:** Predictable, debuggable, enterprise-ready
**Cons:** More boilerplate, complex setup

### 3. Context API + useReducer
**Files:** `src/store/context/TodoContext.tsx`, `src/todo/TodoContext.tsx`

**Key Features:**
- Built-in React solution
- useReducer for complex state logic
- Provider pattern
- No external dependencies

**Pros:** No extra libraries, React-native
**Cons:** Prop drilling, performance issues with deep nesting

## Interview Talking Points

### React Query + useState
- **When to use:** Small-medium apps, server state management
- **Benefits:** Automatic caching, background refetching, optimistic updates
- **Drawbacks:** Not great for complex client state

### Redux Toolkit
- **When to use:** Large apps, complex state interactions
- **Benefits:** Predictable, time-travel debugging, middleware ecosystem
- **Drawbacks:** Learning curve, boilerplate

### Context API
- **When to use:** Small apps, avoiding external dependencies
- **Benefits:** Built-in, simple for prop drilling
- **Drawbacks:** Re-renders, not suitable for frequent updates

## Common Interview Questions

1. **When would you choose one over another?**
   - Size/complexity of app
   - Team familiarity
   - Performance requirements
   - Debugging needs

2. **How do you handle async operations?**
   - React Query: Built-in
   - Redux: Thunks/sagas
   - Context: useEffect + dispatch

3. **State persistence?**
   - All can handle localStorage
   - React Query has built-in persistence
   - Others need manual implementation

4. **Performance considerations?**
   - React Query: Automatic optimization
   - Zustand: Selective subscriptions
   - Redux: Memoized selectors
   - Context: Careful with re-renders

## Running the App

```bash
npm install
npm run dev
```

Visit http://localhost:5174 and click the buttons to switch between implementations.