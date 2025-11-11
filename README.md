# User Management Application

A React-based user management system with drag & drop functionality, built as a technical assessment.

## Features

- **API Integration**: Fetches 10 random users from the [Random User API](https://randomuser.me/)
- **Global State Management**: Uses Zustand for efficient state management
- **Add New Users**: Form to manually create and add new users to the system
- **Drag & Drop**: Move users between "General User List" and "Selected Group" with native HTML5 drag & drop
- **User Details**: Click on any user to view their complete information
- **Local Persistence**: State is persisted in localStorage and survives page reloads
- **TypeScript**: Full TypeScript implementation for type safety
- **Responsive Design**: Works on different screen sizes
- **Loading States**: Visual feedback during API calls
- **Error Handling**: Graceful error handling with user-friendly messages

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Zustand** - State management (with persist middleware)
- **React Router** - Client-side routing
- **SCSS** - Styling with CSS Modules for component isolation
- **Vite** - Build tool and dev server
- **Native HTML5 Drag & Drop API** - No external libraries needed

## Project Structure

```
src/
├── components/                  # Reusable UI components
│   ├── AddUserForm.tsx          # Form for adding new users
│   ├── AddUserForm.module.scss  # Styles for AddUserForm
│   ├── UserCard.tsx             # User card with drag functionality
│   ├── UserCard.module.scss     # Styles for UserCard
│   ├── DroppableList.tsx        # Droppable list container
│   └── DroppableList.module.scss # Styles for DroppableList
├── pages/                       # Page components
│   ├── Home.tsx                 # Main page with user lists
│   ├── Home.module.scss         # Styles for Home page
│   ├── UserDetail.tsx           # User detail page
│   └── UserDetail.module.scss   # Styles for UserDetail page
├── store/                       # State management
│   └── useUserStore.ts          # Zustand store with persistence
├── services/                    # API services
│   └── api.ts                   # API calls and transformations
├── types/                       # TypeScript type definitions
│   ├── user.ts                  # User-related types
│   └── scss.d.ts                # SCSS module declarations
├── App.tsx                      # Main app component with routing
├── App.module.scss              # Styles for App
├── main.tsx                     # Application entry point
└── index.scss                   # Global styles and variables
```

## Installation & Setup

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

4. **Build for production** (optional):
   ```bash
   npm run build
   ```

5. **Preview production build** (optional):
   ```bash
   npm run preview
   ```

## Usage Guide

### Viewing Users
- The home page displays two lists: "General User List" and "Selected Group"
- Users fetched from the API initially appear in the General User List
- Click on any user card to view detailed information

### Adding New Users
1. Click the "+ Add New User" button
2. Fill in the required fields (Name, Email, City, Country)
3. Optionally add a picture URL, gender, and state
4. Click "Add User" to add them to the General User List

### Drag & Drop
- **Move between lists**: Drag a user card from one list and drop it into another
- **Reorder within a list**: Drag a user card and drop it at a different position in the same list
- Visual feedback shows where the card will be dropped

### Persistence
- All changes are automatically saved to localStorage
- Reload the page to see your data persisted

## State Management Explanation

**Why Zustand?**

I chose Zustand over Redux or Context API for the following reasons:

1. **Simplicity**: Zustand has a minimal API with less boilerplate than Redux
2. **Performance**: No need for context providers, preventing unnecessary re-renders
3. **TypeScript Support**: Excellent TypeScript integration out of the box
4. **Middleware**: Built-in persist middleware for localStorage integration
5. **Developer Experience**: Easier to set up and maintain than Redux
6. **Bundle Size**: Smaller bundle size compared to Redux

Zustand strikes the perfect balance between the simplicity of Context API and the power of Redux, making it ideal for medium-sized applications like this one.

## Bonus Features Implemented

- ✅ **Local Persistence**: State survives page reloads using Zustand persist middleware
- ✅ **TypeScript**: Full TypeScript implementation with proper typing
- ✅ **UX Enhancements**:
  - Loading spinner during API calls
  - Hover effects on cards
  - Drag feedback with opacity and scale
  - Error handling with retry option
  - Visual confirmations for drag & drop
  - Responsive layout

## API Reference

**Endpoint**: `https://randomuser.me/api/?results=10`

The application transforms the API response to a simplified User interface for easier state management and rendering.
