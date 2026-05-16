# Grand Aster Hotel Menu

A luxury hotel restaurant web application built with React, Vite, and Tailwind CSS.

## Features

- Elegant landing page with hero section and premium styling
- Menu page with categories: Breakfast, Lunch, Dinner, Drinks, Desserts
- Search and filters for name, category, and veg/non-veg items
- Cart system with quantity updates, removal, and total pricing
- Admin panel to add, edit, and delete menu items
- Dark mode toggle, animations, loading spinner, toast notifications
- Responsive layout for mobile, tablet, and desktop
- Cart state persisted in local storage

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router
- Context API for cart and menu state
- Local storage persistence

## Project Structure

- `src/components` - reusable UI components
- `src/pages` - route pages
- `src/context` - cart and menu state provider
- `src/data` - sample menu data
- `src/hooks` - custom hooks
- `src/utils` - formatting utilities

## Setup

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

## Notes

- The admin panel allows adding new menu items and updating existing ones.
- Cart items persist across refreshes using `localStorage`.
- Replace sample image URLs with your own assets if you want fully offline media.
