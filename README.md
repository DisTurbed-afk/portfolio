# Shardul Khadye - Portfolio

A personal portfolio website built with Next.js, Tailwind CSS, and Framer Motion. Features artistic SVG animations, parallax scroll effects, and a clean minimal design inspired by [Likely Story](https://likely-story.co.uk/).

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Typography**: Inter + Playfair Display (Google Fonts)
- **Deployment**: Vercel

## Features

- Mixed serif/sans-serif typography for character
- Subtle grain texture overlay
- Parallax scroll animations
- Abstract SVG artwork with floating elements
- Responsive design
- Dark section for case studies
- Horizontal scroll gallery for hobbies

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/
│   ├── globals.css     # Global styles + Tailwind config
│   ├── layout.tsx      # Root layout with fonts
│   └── page.tsx        # Main page component
└── components/
    ├── Navigation.tsx  # Sticky nav with hide-on-scroll
    ├── Hero.tsx        # Hero section with name + tagline
    ├── About.tsx       # About section with stats
    ├── CaseStudies.tsx # Work/projects section (dark bg)
    ├── Writing.tsx     # Blog placeholder section
    ├── Hobbies.tsx     # Horizontal scroll gallery
    └── Contact.tsx     # Contact + footer
```

## Customization

### Adding Hobby Images
Replace the placeholder content in `src/components/Hobbies.tsx` with actual images. Add images to `public/images/` and update the hobby data array.

### Changing Colors
Edit the theme variables in `src/app/globals.css`:
```css
@theme {
  --color-background: #F5F3EF;
  --color-foreground: #1A1A1A;
  --color-muted: #666666;
  --color-accent: #FF4D4D;
}
```

### Adding Blog Posts
The Writing section is currently a placeholder. When ready to add content, expand the section with actual blog post data.

## Deployment

The site is configured for Vercel deployment. Simply connect your GitHub repo to Vercel for automatic deployments.

```bash
# Or deploy manually
npx vercel
```

## License

MIT
