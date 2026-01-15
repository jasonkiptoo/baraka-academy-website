# Baraka Academy - React/Next.js Conversion

## Project Structure

This is a modern React application using Next.js with TypeScript and Tailwind CSS. The original HTML website has been componentized following the DRY (Don't Repeat Yourself) principle.

### Directory Layout

```
app/
├── layout.tsx          # Root layout with metadata
├── page.tsx            # Main landing page (composed of sections)
└── globals.css         # Global styles and animations

components/
├── common/
│   ├── Navbar.tsx      # Navigation bar component
│   ├── Card.tsx        # Reusable card component
│   └── EagleSVG.tsx    # Logo SVG component
│
└── sections/
    ├── Hero.tsx                # Hero section
    ├── About.tsx               # About section with SectionTitle component
    ├── AcademicExcellence.tsx  # Academic features section
    ├── StudentLife.tsx         # Student life section with photo gallery
    ├── Facilities.tsx          # Facilities section
    ├── WhyChoose.tsx           # Why choose section
    ├── Testimonials.tsx        # Testimonials section
    ├── CTA.tsx                 # Call to action section
    └── Footer.tsx              # Footer with links

lib/
└── constants.ts        # All data (navigation, cards, facilities, testimonials, etc.)
```

## Key Features

### 1. **Component-Based Architecture**
- Each section is a separate, reusable component
- Common components like `Card` are extracted for DRY principle
- Props-based configuration for maximum flexibility

### 2. **Data-Driven Design**
- All static data is stored in `lib/constants.ts`
- Easy to update content without modifying components
- Navigation links, card data, testimonials, facilities - all centralized

### 3. **Client-Side Interactivity**
- Navbar with scroll detection for visual changes
- Smooth scrolling navigation
- Responsive design with Tailwind CSS

### 4. **TypeScript for Type Safety**
- Full TypeScript coverage
- Type-safe props for all components
- Better IDE autocomplete and error detection

### 5. **Tailwind CSS Styling**
- No external CSS dependencies
- Utility-first CSS approach
- Custom animations and transitions
- Responsive breakpoints (mobile, tablet, desktop)

## Component Breakdown

### Reusable Components

#### `Card.tsx`
Used for About cards, and can be reused for other card-based sections:
```tsx
<Card 
  icon="🎯" 
  title="Our Mission" 
  description="..." 
/>
```

#### `SectionTitle.tsx` (exported from About.tsx)
Provides consistent section headings:
```tsx
<SectionTitle 
  title="About Baraka Academy" 
  subtitle="Building a foundation of excellence..."
/>
```

#### `Navbar.tsx`
Fixed navigation with smooth scroll and active state detection.

### Page Composition

The `page.tsx` composes all sections:
```tsx
<main>
  <Navbar />
  <Hero {...heroData} />
  <About />
  <AcademicExcellence />
  <StudentLife />
  <Facilities />
  <WhyChoose />
  <Testimonials />
  <CTA />
  <Footer />
</main>
```

## Data Constants Example

```ts
export const ABOUT_CARDS = [
  {
    id: "mission",
    icon: "🎯",
    title: "Our Mission",
    description: "..."
  },
  // ... more cards
];
```

All data arrays follow this pattern for consistency.

## Styling Approach

### Colors (CSS Variables)
- Primary Red: `#8B0000`
- Primary Gold: `#D4A574`
- Primary Grey: `#505050`
- Warm White: `#FAF7F2`

### Responsive Design
- Mobile-first approach
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px)
- Example: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`

## Running the Project

### Development
```bash
npm run dev
```
Opens at `http://localhost:3000`

### Building
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Key Improvements Over HTML

1. **Reusable Components** - Reduces code duplication
2. **Type Safety** - TypeScript catches errors at build time
3. **Dynamic Data** - Easy to connect to a backend/CMS
4. **Better Performance** - Next.js optimization
5. **Maintainability** - Clear separation of concerns
6. **Scalability** - Easy to add new sections or pages
7. **Interactivity** - Client-side hooks for dynamic behavior

## Adding New Sections

To add a new section:

1. Create component in `components/sections/NewSection.tsx`
2. Add data to `lib/constants.ts`
3. Import and include in `app/page.tsx`

Example:
```tsx
// components/sections/NewSection.tsx
import { SectionTitle } from './About';

export default function NewSection() {
  return (
    <section className="py-24 px-4 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle title="..." subtitle="..." />
      {/* Content */}
    </section>
  );
}
```

## Next Steps

1. Connect to a CMS for dynamic content
2. Add a contact form in the footer
3. Create additional pages (blog, news, etc.)
4. Add image optimization with Next.js Image component
5. Implement SEO improvements
6. Add analytics tracking
