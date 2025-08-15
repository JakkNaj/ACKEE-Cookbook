# ACKEE Cookbook

This project is a frontend application created as a homework assignment for [ACKEE's Cookbook Web Task](https://github.com/AckeeCZ/cookbook-web-task?tab=readme-ov-file).

## Tech Stack & Architecture Decisions

### Core Technologies
- **React + Vite**: Built using React with Vite as the build tool, since Create React App is now deprecated
- **TypeScript**: Implemented with strict type safety for better code quality and developer experience
- **Material-UI (MUI)**: Used for consistent and modern UI components

### State Management
- No external state management library (like Redux or Zustand) was used since it wasn't necessary for this application's scope
- React Query handles API state management efficiently, which would be perfect for a real API implementation

### Forms & Validation
- **React Hook Form**: For efficient form handling
- **Yup**: For schema-based form validation

### Routing
- **React Router**: Handles client-side routing

### Known Limitations
- The API doesn't provide an endpoint for fetching recipe details by ID, resulting in overfetching (fetching all recipes and filtering for the needed detail)
- Recipe ratings are persisted in browser cookies since there's no backend implementation for rating storage

## Development Setup

This template provides a minimal setup to get React working in Vite with HMR and ESLint rules.

## How to run
1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

The app will be available at [http://localhost:5173](http://localhost:5173) by default.
