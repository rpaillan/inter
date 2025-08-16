# API Call with useState & useEffect Example

This is a React application that demonstrates how to use `useState` and `useEffect` hooks to make API calls and implement search functionality.

## Features

- **API Integration**: Fetches posts from [JSONPlaceholder API](https://jsonplaceholder.typicode.com/posts?title_like=quo)
- **useState Hook**: Manages application state (posts, loading, error, search terms)
- **useEffect Hook**: Handles API calls when search terms change
- **Search Experience**: Two types of search:
  - **API Search**: Triggers new API calls with different search terms
  - **Local Search**: Filters already loaded posts without additional API calls
- **Responsive Design**: Modern UI with hover effects and mobile-friendly layout

## Technologies Used

- React 18
- Vite (for fast development and building)
- CSS3 with modern features (Grid, Flexbox, CSS Variables)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## How It Works

### State Management with useState

The app uses several state variables:
- `posts`: Stores all posts fetched from the API
- `loading`: Tracks API call status
- `error`: Stores any error messages
- `searchTerm`: Current search term for API calls
- `filteredPosts`: Posts filtered by local search

### API Calls with useEffect

The `useEffect` hook triggers whenever `searchTerm` changes:
- Sets loading state to true
- Makes API call to JSONPlaceholder
- Updates posts state with response
- Handles errors gracefully
- Sets loading to false when complete

### Search Functionality

1. **API Search**: Changes the `searchTerm` state, triggering a new API call
2. **Local Search**: Filters existing posts without making new API calls for better performance

## API Endpoint

The app calls the JSONPlaceholder API:
```
https://jsonplaceholder.typicode.com/posts?title_like={searchTerm}
```

This endpoint returns posts where the title contains the search term.

## Project Structure

```
src/
├── App.jsx          # Main component with hooks and API logic
├── App.css          # Component-specific styles
├── main.jsx         # Application entry point
└── index.css        # Global styles
```

## Learning Points

- **useState**: Managing multiple pieces of state in a component
- **useEffect**: Handling side effects (API calls) in functional components
- **Dependency Array**: Controlling when useEffect runs
- **Async/Await**: Modern JavaScript for API calls
- **Error Handling**: Graceful error states and user feedback
- **Performance**: Local filtering vs. API calls

## Customization

You can easily modify this example by:
- Changing the API endpoint
- Adding more search filters
- Implementing pagination
- Adding sorting functionality
- Styling with different CSS frameworks 