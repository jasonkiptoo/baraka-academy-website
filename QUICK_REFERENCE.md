# Quick Developer Reference

## 🚀 Getting Started

```bash
# Install Node version
nvm use v20

# Install dependencies (if needed)
npm install

# Start development server
npm run dev

# Open browser
# http://localhost:3000
```

## 📂 File Locations Quick Map

| Need to... | Go to... |
|-----------|----------|
| Change navbar links | `lib/constants.ts` → `NAV_LINKS` |
| Update about section text | `lib/constants.ts` → `ABOUT_CARDS` |
| Modify colors | `app/globals.css` → `:root` variables |
| Edit footer links | `lib/constants.ts` → `FOOTER_LINKS` |
| Change testimonials | `lib/constants.ts` → `TESTIMONIALS` |
| Update facilities | `lib/constants.ts` → `FACILITIES` |
| Modify hero text | `app/page.tsx` → `heroData` object |
| Edit Navbar styling | `components/common/Navbar.tsx` |
| Add new section | Create in `components/sections/` |

## 🎨 Common Styling Classes

```tsx
// Layout
className="max-w-7xl mx-auto"          // Centered container
className="py-24 px-4 lg:px-8"         // Section padding
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"

// Colors
className="text-red-800"               // Primary red
className="bg-amber-50"                // Warm white background
className="text-gray-700"              // Secondary text

// Interactive
className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2.5"
className="group hover:text-yellow-600"

// Typography
className="text-5xl font-bold"         // Large heading
className="text-xl font-semibold"      // Subtitle
className="text-base leading-relaxed"  // Body text
```

## 📝 Common Component Patterns

### Using Card Component
```tsx
import Card from '@/components/common/Card';

<Card 
  icon="🎯"
  title="Our Mission"
  description="To provide quality education..."
/>
```

### Using SectionTitle
```tsx
import { SectionTitle } from '@/components/sections/About';

<SectionTitle 
  title="Section Name"
  subtitle="Short description here"
/>
```

### Adding Data to Constants
```tsx
// lib/constants.ts
export const NEW_DATA = [
  {
    id: "unique-id",
    icon: "📚",
    title: "Title Text",
    description: "Description text..."
  }
];

// In component
import { NEW_DATA } from '@/lib/constants';

{NEW_DATA.map(item => (
  <Component key={item.id} {...item} />
))}
```

## 🔄 Common Tasks

### Update Navigation Links
```tsx
// lib/constants.ts
export const NAV_LINKS = [
  { label: "New Link", href: "#new-section" },
  // ... rest
];
```

### Add New Testimonial
```tsx
// lib/constants.ts → TESTIMONIALS
export const TESTIMONIALS = [
  {
    id: "new-id",
    text: "Quote text here...",
    author: "Author Name",
    role: "Role/Title",
  },
  // ... rest
];
```

### Create New Section
```tsx
// components/sections/MySection.tsx
import { SectionTitle } from './About';
import { MY_DATA } from '@/lib/constants';

export default function MySection() {
  return (
    <section id="my-section" className="py-24 px-4 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle title="Title" subtitle="Subtitle" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MY_DATA.map(item => (
          <Card key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}

// app/page.tsx - Add import
import MySection from '@/components/sections/MySection';

// Add to JSX after relevant section
<MySection />
```

## 🎯 TypeScript Tips

### Define Props
```tsx
interface MyComponentProps {
  title: string;
  items: Item[];
  onClick?: () => void;
}

export default function MyComponent({ 
  title, 
  items, 
  onClick 
}: MyComponentProps) {
  // Component body
}
```

### Use Enums for Variants
```tsx
type ButtonVariant = 'primary' | 'secondary';

interface ButtonProps {
  text: string;
  variant: ButtonVariant;
}
```

## 🔍 Debugging

### Check Console
```bash
# Terminal should show no errors
# Check browser dev tools: F12 or Cmd+Option+I
```

### TypeScript Errors
```bash
# Check immediately in VS Code
# Build will catch issues:
npm run build
```

### Component Not Showing
1. Check if imported in `app/page.tsx`
2. Check if export statement exists
3. Check console for errors
4. Verify class names aren't typo'd

## 📊 Data Structure Examples

### Card-like Data
```ts
{
  id: "unique-id",
  icon: "emoji",
  title: "Title",
  description: "Text"
}
```

### Section with Images/Graphics
```ts
{
  id: "unique-id",
  title: "Title",
  description: "Description",
  svgContent: <Component />  // Or image path
}
```

### Navigation Item
```ts
{
  label: "Link Text",
  href: "#section-id"
}
```

### Testimonial
```ts
{
  id: "unique-id",
  text: "Quote...",
  author: "Name",
  role: "Position"
}
```

## ⚡ Performance Tips

1. **Use Next.js Image component** for images:
   ```tsx
   import Image from 'next/image';
   <Image src="..." alt="..." width={} height={} />
   ```

2. **Lazy load sections** with `dynamic`:
   ```tsx
   import dynamic from 'next/dynamic';
   const Section = dynamic(() => import('@/components/sections/Section'));
   ```

3. **Memoize components** with heavy re-renders:
   ```tsx
   import { memo } from 'react';
   export default memo(MyComponent);
   ```

## 🌐 Deployment

### Build for Production
```bash
nvm use v20
npm run build
npm start
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Environment Variables
Create `.env.local` for local secrets:
```
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 📚 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
- [React Hooks](https://react.dev/reference/react)

## 🆘 Common Issues

### Port 3000 Already in Use
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Node Version Error
```bash
# Ensure v20+
nvm list
nvm use v20
```

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Styles Not Applying
1. Check class names for typos
2. Verify Tailwind is included in globals.css
3. Restart dev server
4. Clear browser cache (Cmd+Shift+Delete)

## 📞 Component Props Reference

### Common Props Across Components

```tsx
// Most components accept className
className="custom-classes"

// Most sections have standard structure
id="section-id"           // For anchor links
className="py-24 px-4"    // Standard padding

// Reusable components
Card, SectionTitle        // Accept most data types
Navbar                    // No props, uses constants
Footer                    // No props, uses constants
```

---

**Last Updated:** January 2026  
**Framework:** Next.js 16 with React 19 + TypeScript  
**Styling:** Tailwind CSS 4
