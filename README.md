# Tech Explorer

A modern, responsive GitHub repository explorer built using React, Vite and React Router as part of my Week 3 Full Stack Development Internship at SDM Technology.

Tech Explorer allows users to discover open-source repositories, search for projects and maintain a personal collection of favorite repositories.

## Features

- Three-page navigation using React Router
- Live repository data using the GitHub REST API
- Search repositories by keywords
- Display repository stars, forks and programming languages
- Add and remove favorite repositories
- Persistent favorites using localStorage
- Loading, error and empty states
- Responsive dark-themed user interface
- Active navigation highlighting

## Technologies Used

- React.js
- Vite
- React Router DOM
- JavaScript (ES6+)
- HTML5
- CSS3
- GitHub REST API
- localStorage

## Application Routes

| Page | Route | Description |
|---|---|---|
| Home | / | Introduction and dashboard overview |
| Explore | /explore | Search and discover GitHub repositories |
| Favorites | /favorites | View and manage saved repositories |

## React Concepts Implemented

- Functional components
- Reusable components
- Props and state management
- useState hook
- useEffect hook
- Client-side routing
- Conditional rendering
- Asynchronous API requests
- Effect cleanup using AbortController
- Persistent data storage

## Project Structure

```text
tech-explorer/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── RepoCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Explore.jsx
│   │   └── Favorites.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## API Integration

The application uses the GitHub REST API to retrieve repositories based on user search queries.

API endpoint:

```text
https://api.github.com/search/repositories
```

An active internet connection is required to fetch repository data. API requests are subject to GitHub's rate limits.

## What I Learned

- Implementing navigation using React Router.
- Building multi-page single-page applications.
- Managing application state using useState.
- Fetching external API data using useEffect.
- Handling loading states and API errors.
- Cleaning up asynchronous requests using AbortController.
- Sharing state between multiple pages.
- Persisting user preferences using localStorage.
- Designing responsive and reusable UI components.

## Author

**Mannan Mehirchandani**

Developed as part of the Week 3 Full Stack Development Internship at SDM Technology.