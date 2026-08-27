# Pulseboard --- Product & Business Signals Dashboard

Pulseboard is a modern React dashboard prototype for monitoring product
and business signals in one place.

The project focuses on building a realistic frontend application flow
rather than a static UI. It demonstrates authentication, protected
routes, global state management, API communication, caching, search,
filtering, pagination, and session persistence.

> **Project status:** Frontend prototype\
> **Data source:** DummyJSON\
> **Authentication:** Demo-only, using `localStorage`

## Screenshots

### Login

![Pulseboard Login](/src/screenshots/ss1.png)

### Product Signals

![Pulseboard Product Signals](/src/screenshots/ss2.png)

### Dashboard

![Pulseboard Dashboard](/src/screenshots/ss3.png)

## What the Project Solves

Product information can become difficult to explore when data, signals,
and workspace metrics are spread across different places.

Pulseboard provides a centralized workspace where users can:

- Create an account and log in
- Access protected dashboard routes
- Stay authenticated after refreshing the page
- View product catalogue data
- Search products
- Filter products by category
- Navigate through paginated results
- Cache API data for a smoother experience
- View workspace metrics such as tracked products, active signals, and
  team focus
- Log out and end the current session

## Application Flow

```text
New User
   ↓
Create Account
   ↓
Credentials saved in localStorage
   ↓
Login
   ↓
Redux authentication state
   ↓
Protected Dashboard
   ↓
Product API
   ↓
TanStack Query caching + pagination
   ↓
Search / Filter / Browse products
```

Returning users can refresh the dashboard without immediately losing
their demo session because the authentication state is persisted
locally.

## Core Features

### Authentication

- Registration flow
- Login flow
- Logout
- Protected routes
- Authentication state with Redux Toolkit
- Demo session persistence using `localStorage`

### Product Catalogue

- Fetch products from DummyJSON
- Search products
- Category filtering
- Paginated product listing
- Loading and error states
- Cached API responses

### Dashboard

- Tracked product count
- Active signal count
- Team focus metric
- Weekly momentum indicator
- Product signal catalogue

### Frontend Architecture

- React component-based architecture
- React Router for application navigation
- Redux Toolkit for global authentication state
- Async thunks for authentication requests/flows
- TanStack Query for server-state management and caching
- Axios for HTTP requests
- React Hook Form for form handling and validation
- Lazy-loaded route components for code splitting
- Tailwind CSS for responsive styling

## Tech Stack

Technology Purpose

---

React.js UI development
Tailwind CSS Styling and responsive UI
React Router Routing and protected routes
Redux Toolkit Global authentication state
Redux Thunk / Async Thunks Asynchronous Redux logic
TanStack Query Server-state management, caching and pagination
Axios API communication
React Hook Form Form handling
localStorage Demo authentication persistence
DummyJSON Product API

## Why TanStack Query?

Redux is useful for application/client state such as authentication
state.

Product data coming from an API is different: it is **server state**.

TanStack Query is used here because it provides features such as:

- API response caching
- Query lifecycle management
- Loading and error states
- Pagination support
- Background refetching
- Avoiding unnecessary duplicate requests

This keeps server-state concerns separate from application state.

## Why Redux Toolkit?

Redux Toolkit manages authentication-related client state, such as:

- Current user
- Authentication status
- Login/logout state
- Persisted session restoration

The project intentionally separates authentication/client state from
API/server state handled by TanStack Query.

## Authentication Note

This project uses `localStorage` to simulate authentication because it
is a frontend-focused prototype.

That approach is **not suitable for production authentication**.

A production implementation should move authentication to a backend and
use a secure authentication mechanism, such as:

- HTTP-only secure cookies
- Server-side session management or properly designed token-based
  authentication
- Password hashing on the server
- Server-side authorization
- Proper token/session expiration and rotation

No real user credentials or sensitive authentication data should be
stored directly in browser `localStorage`.

## Performance & Scalability Considerations

The project also demonstrates several frontend optimization concepts:

- Route-level lazy loading
- Code splitting
- API response caching
- Paginated data fetching
- Separation of client state and server state
- Reusable components
- Avoiding unnecessary API requests through query caching

For a production-scale application, additional work would be required
around backend architecture, database design, authentication,
authorization, observability, API rate limiting, caching strategy, and
deployment infrastructure.

## Disclaimer

Pulseboard is a learning/demo project. Product information is sourced
from DummyJSON and the authentication flow is intentionally simplified
for frontend demonstration purposes.
