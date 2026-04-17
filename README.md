# CineStreamOTT Web

A modern, feature-rich OTT (Over-The-Top) streaming platform website built with React, TypeScript, and Tailwind CSS. This is a web conversion of the CineStreamOTT Android APK, bringing the full streaming experience to the browser.

## Features

### Core Functionality
- **Movie Browsing**: Browse and discover movies across multiple categories
- **Search & Filter**: Advanced search with category and rating filters
- **Watchlist**: Save favorite movies for later viewing
- **Movie Details**: Comprehensive movie information including ratings, year, and descriptions
- **Responsive Design**: Fully responsive interface that works on mobile, tablet, and desktop
- **Modern Streaming Aesthetic**: Dark theme with purple and coral accents inspired by premium streaming platforms

### User Interface
- **Hero Banner**: Featured movie showcase with gradient overlays
- **Horizontal Carousels**: Trending movies and category-based collections
- **Movie Cards**: Interactive cards with hover effects and quick actions
- **Category Navigation**: Browse movies by genre
- **Sticky Header**: Always-accessible navigation and search
- **Footer**: Quick links, social media, and additional resources

## Technology Stack

### Frontend
- **React 19**: Modern React with hooks and functional components
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework with OKLCH color space
- **Wouter**: Lightweight client-side routing
- **Lucide React**: Beautiful icon library
- **shadcn/ui**: High-quality UI components

### Design System
- **Typography**: Poppins (display/headers) + Inter (body text)
- **Color Palette**:
  - Primary: Electric Purple (OKLCH: 0.6 0.25 290)
  - Accent: Coral Red (OKLCH: 0.65 0.22 20)
  - Background: Deep Charcoal (OKLCH: 0.15 0 0)
  - Foreground: Off-White (OKLCH: 0.95 0 0)

## Project Structure

```
client/
├── public/              # Static assets (favicon, manifest)
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Header.tsx   # Navigation header
│   │   ├── Footer.tsx   # Footer with links
│   │   └── ...
│   ├── pages/           # Page-level components
│   │   ├── Home.tsx     # Home page with hero and trending
│   │   ├── Movies.tsx   # Movies browsing page
│   │   ├── Watchlist.tsx # User's watchlist
│   │   └── NotFound.tsx # 404 page
│   ├── contexts/        # React contexts
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions
│   ├── App.tsx          # Main app component with routing
│   ├── main.tsx         # React entry point
│   └── index.css        # Global styles and theme
└── index.html           # HTML template
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

The development server will start at `http://localhost:3000`

## Development Guidelines

### Design Philosophy
This website follows a **Modern Streaming Aesthetic** with:
- Content-first layout prioritizing movie discovery
- Smooth, purposeful animations
- Dark, immersive viewing experience
- Bold typography hierarchy
- Smooth transitions and hover effects

### Component Development
- Use shadcn/ui components for consistency
- Leverage Tailwind utilities for styling
- Keep components modular and reusable
- Add proper TypeScript types
- Include JSDoc comments for complex logic

### Styling
- Use semantic color variables (e.g., `text-primary`, `bg-accent`)
- Maintain consistent spacing using Tailwind scale
- Apply animations for enhanced UX
- Ensure dark theme compatibility

## Features Roadmap

### Phase 1 (Current)
- ✅ Home page with hero banner
- ✅ Movie browsing and filtering
- ✅ Watchlist management
- ✅ Responsive design
- ✅ Modern UI components

### Phase 2 (Planned)
- 🔄 User authentication (Firebase/OAuth)
- 🔄 Video player integration
- 🔄 Movie details page
- 🔄 User profiles
- 🔄 Ratings and reviews

### Phase 3 (Future)
- 🔄 Admin panel for content management
- 🔄 Subscription management
- 🔄 Payment integration (Stripe)
- 🔄 Reels/Short-form content
- 🔄 Social sharing features
- 🔄 Push notifications

## Backend Integration

This is currently a static frontend. To add backend functionality:

```bash
# Upgrade to full-stack with database
webdev_add_feature web-db-user
```

This will enable:
- Firebase Realtime Database integration
- User authentication
- Backend API endpoints
- Server-side rendering capabilities

## API Integration

### Firebase Realtime Database
The app is designed to integrate with Firebase for:
- Movie data storage
- User watchlists
- User profiles
- Ratings and reviews

### TMDB API (Optional)
For enhanced movie metadata:
- Movie details and ratings
- Cast information
- Backdrop images

## Performance Optimization

- Lazy loading for images
- Code splitting for routes
- Optimized bundle size
- CSS-in-JS minimization
- Image compression and WebP support

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure TypeScript checks pass: `npm run check`
4. Format code: `npm run format`
5. Submit a pull request

## License

MIT License - See LICENSE file for details

## Support

For issues, feature requests, or questions:
- Open an issue on GitHub
- Contact the development team
- Check documentation at `/docs`

## Changelog

### Version 1.0.0
- Initial release
- Core streaming platform features
- Modern UI with dark theme
- Responsive design
- Movie browsing and filtering

---

Built with ❤️ by the CineStream Team
