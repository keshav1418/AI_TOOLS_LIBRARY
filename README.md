# AI-ZONE | AI Tools Library

AI-ZONE is a React website for discovering AI tools, learning resources, and
communities. Browse tools by category, search the directory, and follow links
to the tools' official websites.

## Features

- Search AI tools and filter them by category.
- Like or save tools, then filter the directory by those selections.
- Browse a curated selection of 10 AI tools for 2026.
- Find learning materials, documentation, and AI research links.
- Discover AI communities and developer forums.
- Explore AI tutorial videos.
- Switch between light and dark themes.

Tool ratings shown in the directory are AI-ZONE editorial estimates, not
independent benchmark results. Tools without an individual review use a
provisional 4.0 rating.

## Pages

| Route | Description |
| --- | --- |
| `/` | Home page and featured AI tools |
| `/categoriesbar` | Searchable, category-filtered AI tool directory |
| `/AItutorials` | AI tutorials and videos |
| `/resources` | AI learning, research, and developer resources |
| `/community` | AI communities and discussion forums |
| `/about` | About AI-ZONE |
| `/contact` | Contact page |

## Getting Started

### Requirements

- Node.js and npm

### Install and run

```bash
npm ci
npm run dev
```

Vite prints the local development URL after the server starts.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Built With

- React
- Vite
- React Router
- Bootstrap and Bootstrap Icons

## Project Structure

```text
src/
  components/   Shared navigation
  foot/         Site footer
  pages/        Home, directory, resources, community, and other pages
  App.jsx       Routes and shared layout
  main.jsx      Application entry point
```
application link: https://toolsai-omega.vercel.app/
