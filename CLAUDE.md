# Portfolio Website - Claude Code Context

## Project Overview
Personal portfolio website for Shardul Khadye - Software Engineer. Built with Next.js 16, Tailwind CSS v4, and Framer Motion.

## Design Direction
- **Inspiration**: [Likely Story](https://likely-story.co.uk/) - minimal, artistic, subtle animations
- **Typography**: Mixed serif (Playfair Display) + sans-serif (Inter) for character
- **Colors**: Warm off-white (#F5F3EF) background, near-black (#1A1A1A) text, red accent (#FF4D4D)
- **Vibe**: Professional but human, subtle "awe" elements, not corporate/sterile

## Key Features
1. **Grain texture overlay** - Subtle noise across entire page
2. **Parallax scroll** - SVG shapes move at different speeds
3. **Abstract SVG artwork** - Flowing curves, concentric circles, geometric shapes
4. **Animated elements** - Pulsing dots, breathing blobs, rotating accents
5. **Text reveal animations** - Name slides up on load
6. **Horizontal scroll gallery** - Hobbies section

## Sections
1. **Hero** - Name, tagline "Building systems that scale", social links
2. **About** - Career narrative (BITS → SmartIAM → Meesho → PhonePe), stats
3. **Case Studies** - 3 Meesho projects with metrics (dark background)
4. **Writing** - Placeholder for future blog content
5. **Hobbies** - Horizontal scroll: Music/raves, hiking, CS, mycology, lifting, meditation
6. **Contact** - Email + LinkedIn/Instagram

## Tech Stack
- Next.js 16 (App Router)
- Tailwind CSS v4 (uses @theme for config, not tailwind.config.ts)
- Framer Motion (scroll animations, hover effects)
- react-icons (social icons)

## Important Files
- `src/app/globals.css` - Theme colors, grain texture, custom classes
- `src/app/layout.tsx` - Font setup (Inter + Playfair Display)
- `src/components/*.tsx` - All section components

## Social Links
- LinkedIn: https://www.linkedin.com/in/shardul-k-9a9ab5125/
- Instagram: https://www.instagram.com/shardulk.109/
- Email: khadyeshardul@gmail.com

## Future Enhancements (TODO)
- [ ] Add real images to Hobbies section
- [ ] Add custom favicon
- [ ] Add mobile hamburger menu
- [ ] Add smooth scroll library (Lenis)
- [ ] Add preloader animation
- [ ] Populate Writing section with blog posts

## Agency Context
This portfolio is the founder profile page for a future AI consultancy agency. See `/Users/shardul/PersonalProj/agency-research/` for agency planning docs. The aesthetic should align with the agency's premium positioning.

## Commands
```bash
npm run dev    # Start dev server (localhost:3000)
npm run build  # Production build
npm start      # Start production server
```
