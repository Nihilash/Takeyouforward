# Interactive Wall Calendar Component

A polished, visually striking, interactive Wall Calendar component built as a "Frontend Engineering Challenge". It seamlessly merges physical wall calendar aesthetics with modern web functionality.

## Features ✨

- **Physical Wall Calendar Aesthetic**: Utilizes a prominent hero image to anchor the design, creating a split-pane layout on desktop that beautifully represents a real-world vertical calendar context.
- **Glassmorphism & Vanilla CSS**: Engineered completely with Vanilla CSS Modules, completely avoiding utility classes like Tailwind, to showcase raw styling abilities. It uses deep shadows, smooth transitions, and glass-like panel borders for a premium look.
- **Dynamic Date Range Selection**: Allows users to intuitively click a start date and an end date. Intervening dates are dynamically high-lighted with specific range states.
- **Integrated Local Notes**: Persistent notebook area directly attached to each month, syncing efficiently with the browser's `localStorage`.
- **Fully Responsive Navigation**: Collapses gracefully into a vertical layout for mobile interfaces while maintaining tap targets and readable text.

## Architecture

- **Next.js (App Router)**: Gives a fast baseline for modern React development.
- **Vanilla CSS Modules**: Highly scoped, semantic CSS properties ensuring styles don't leak. It uses CSS Custom Properties (variables) in `globals.css` to handle token mapping (e.g. `var(--bg-primary)`).
- **Client Components**: Because `localStorage` is used for the integrated notes widget and standard DOM logic drives the date picking, we use `'use client'` on components.

## Local Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```
2. **Start the Development Server**
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your favorite local browser to view it.

## Creative Liberties Taken
- Added hover interactions to clearly indicate which days can be selected.
- Highlight states on the hero wrapper image for visual scaling (subtle zoom).
- Integrated gradient background logic for the application body.

> Note: All data persistence relies safely on client-side Storage without external API constraints.
