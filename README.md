# User Todos Manager

A modern React application for managing and viewing todos for multiple users. This application provides an intuitive interface to browse users, select a user, and view/manage their todos with filtering capabilities.

## Features

- **User Management**: Browse and select from a list of users
- **Todo Management**: View todos for selected users
- **Filtering**: Toggle to hide/show completed todos
- **State Persistence**: Selected user and filter preferences are persisted in session storage
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Error Handling**: Comprehensive error handling with user-friendly error messages
- **Loading States**: Visual feedback during data fetching

## Project Structure

```
user_todos_manager/
├── src/
│   ├── api/                    # API layer for external data fetching
│   │   ├── todos.ts           # Todo API functions
│   │   └── users.ts           # User API functions
│   ├── assets/                 # Static assets (images, icons)
│   ├── components/            # Reusable React components
│   │   ├── Todo/             # Individual todo item component
│   │   ├── TodosList/        # List of todos with filtering logic
│   │   ├── User/             # Individual user item component
│   │   └── UsersList/        # List of users with selection logic
│   ├── config/               # Application configuration
│   │   └── routes/           # Route definitions
│   ├── pages/                # Page components
│   │   ├── Error/            # Error page component
│   │   ├── Home/             # Main home page with sidebar layout
│   │   └── NotFound/         # 404 not found page
│   ├── store/                # State management (Zustand stores)
│   │   ├── todoStore.ts      # Todo state and actions
│   │   └── userStore.ts      # User state and actions
│   ├── types/                # TypeScript type definitions
│   │   ├── todo.ts           # Todo type definitions
│   │   └── user.ts           # User type definitions
│   ├── App.tsx               # Root application component
│   ├── main.tsx              # Application entry point
│   └── index.css             # Global styles
├── public/                   # Public static files
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
└── vitest.config.ts         # Vitest test configuration
```

### Key Directories

- **`api/`**: Contains functions for fetching data from external APIs (JSONPlaceholder). Uses `fp-ts` for functional error handling with `TaskEither`.
- **`components/`**: Reusable UI components organized by feature. Each component has its own directory with component file, styles, tests, and custom hooks.
- **`pages/`**: Top-level page components that compose multiple components together.
- **`store/`**: Zustand stores for global state management. Handles user and todo data, loading states, and error states.
- **`types/`**: TypeScript interfaces and type definitions for domain models.
- **`config/routes/`**: Centralized route configuration using React Router.

## External Libraries

### Production Dependencies

- **React** (`^19.2.0`): UI library for building the user interface
- **React DOM** (`^19.2.0`): React renderer for web browsers
- **React Router DOM** (`^7.12.0`): Declarative routing for React applications
- **Zustand** (`^5.0.10`): Lightweight state management library for React
- **fp-ts** (`^2.16.11`): Functional programming library for TypeScript, used for error handling with `TaskEither` and `Either` types

### Development Dependencies

- **Vite** (`^7.2.4`): Fast build tool and development server
- **TypeScript** (`~5.9.3`): Type-safe JavaScript with static type checking
- **Vitest** (`^4.0.17`): Fast unit test framework powered by Vite
- **@testing-library/react** (`^16.3.1`): Testing utilities for React components
- **@testing-library/jest-dom** (`^6.9.1`): Custom Jest matchers for DOM testing
- **@testing-library/user-event** (`^14.6.1`): User interaction simulation for tests
- **ESLint** (`^9.39.1`): Code linting and quality tool
- **TypeScript ESLint** (`^8.46.4`): ESLint rules for TypeScript

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Testing

Run tests:
```bash
npm test
```

Run tests with UI:
```bash
npm run test:ui
```

### Linting

Check code quality:
```bash
npm run lint
```

## Architecture Highlights

- **Functional Programming**: Uses `fp-ts` for type-safe error handling, avoiding try-catch blocks in favor of `Either` and `TaskEither` types
- **State Management**: Zustand provides lightweight, hook-based state management without boilerplate
- **Component Organization**: Feature-based component structure with co-located styles and tests
- **Type Safety**: Full TypeScript coverage for type safety and better developer experience
- **Responsive Design**: CSS Modules with mobile-first responsive breakpoints

## API Integration

The application fetches data from [JSONPlaceholder](https://jsonplaceholder.typicode.com/):
- Users: `https://jsonplaceholder.typicode.com/users`
- Todos: `https://jsonplaceholder.typicode.com/todos?userId={userId}`

All API calls use functional error handling with `fp-ts` `TaskEither` to handle errors in a type-safe manner.

## Browser Support

Modern browsers that support ES6+ features. Tested on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
