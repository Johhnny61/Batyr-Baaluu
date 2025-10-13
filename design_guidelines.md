# Design Guidelines: Batyr Sewing Factory Website

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium fashion e-commerce and manufacturing brands, combining elements from:
- **Primary References**: Zara, Mango, & Other Stories (fashion e-commerce aesthetics)
- **Secondary Influence**: Apple HIG (minimalist clarity), Stripe (sophisticated use of space)
- **Key Principles**: Bold color statements, generous whitespace, product-focused imagery, smooth micro-interactions

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary Brand: 220 90% 56% (vibrant electric blue)
- Primary Accent: 340 82% 52% (energetic coral pink)
- Background: 0 0% 100% (pure white)
- Surface: 220 14% 96% (soft gray for cards)
- Text Primary: 220 26% 14% (deep navy)
- Text Secondary: 220 13% 46% (muted slate)

**Dark Mode:**
- Primary Brand: 220 90% 62% (lighter blue for contrast)
- Primary Accent: 340 82% 58% (lighter coral)
- Background: 220 26% 7% (deep navy black)
- Surface: 220 20% 12% (elevated dark surface)
- Text Primary: 220 14% 96% (off-white)
- Text Secondary: 220 10% 71% (light gray)

**Gradient Accents** (use sparingly for hero/CTAs):
- Blue-to-Purple: from 220 90% 56% to 280 70% 50%
- Coral-to-Orange: from 340 82% 52% to 20 90% 60%

### B. Typography

**Font Stack:**
- Primary: 'Inter' (body, UI elements)
- Headings: 'Montserrat' (bold statements, section titles)
- Accent: 'Playfair Display' (elegant product names, hero taglines)

**Type Scale:**
- Hero H1: text-6xl md:text-7xl lg:text-8xl font-heading font-bold
- Section H2: text-4xl md:text-5xl font-heading font-semibold
- Subsection H3: text-2xl md:text-3xl font-heading font-medium
- Body Large: text-lg md:text-xl
- Body: text-base
- Small: text-sm

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 md:p-8 lg:p-12
- Section padding: py-16 md:py-20 lg:py-32
- Grid gaps: gap-6 md:gap-8 lg:gap-12
- Container max-widths: max-w-7xl with px-4 md:px-6 lg:px-8

**Responsive Breakpoints:**
- Mobile: base (< 768px) - single column, stack everything
- Tablet: md (768px - 1024px) - 2-column grids, adjusted spacing
- Desktop: lg (> 1024px) - 3-4 column grids, full layouts

### D. Component Library

**Navigation:**
- Sticky header with glass-morphism effect (backdrop-blur-xl bg-white/80)
- Bilingual toggle (RU/EN) as pill-shaped switch
- Mobile: hamburger menu with slide-in drawer
- Logo: Bold "BATYR" wordmark with small blouse icon

**Hero Section:**
- Full-height (min-h-screen) with gradient overlay on hero image
- Centered content with large heading (Playfair Display) + subheading (Inter)
- Primary CTA: Vibrant gradient button (px-8 py-4 text-lg)
- Background: High-quality image of elegant blouses with 40% dark overlay

**Collection Cards:**
- Aspect ratio 3:4 for product imagery
- Hover effect: scale-105 transform with shadow-2xl
- Card structure: Image + Title (centered) + "View Details" ghost button
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

**Work Stages Section (8 Steps):**
- Vertical timeline on mobile, horizontal on desktop
- Each step: numbered circle (gradient fill) + icon + title + brief description
- Connected by dashed line (border-dashed)
- Steps: 1) Consultation 2) Design 3) Material Selection 4) Cutting 5) Sewing 6) Quality Control 7) Finishing 8) Delivery

**Forms:**
- Floating labels with smooth transition
- Input fields: border-2 focus:border-primary with ring-4 ring-primary/20 on focus
- Buttons: Full-width on mobile, auto-width on desktop
- Validation: Inline error messages in coral accent color

**Modal Windows:**
- Backdrop: backdrop-blur-md bg-black/50
- Content: max-w-4xl with smooth slide-up entrance
- Image gallery: Swiper carousel with thumbnails below
- Close button: top-right with hover:rotate-90 transition

**Footer:**
- Three-column layout (desktop): Company Info | Quick Links | Contact
- Background: Deep navy (220 26% 7%) with light text
- Social icons: Hover effect with primary color fill

### E. Animation Strategy

**Scroll Animations (using Intersection Observer or library like AOS):**
- Fade-in-up for text blocks (duration: 600ms, delay: stagger 100ms for lists)
- Scale-in for cards (from 0.9 to 1, duration: 500ms)
- Slide-in-left/right for alternating sections (duration: 700ms)
- Parallax subtle movement for hero background (-0.3 multiplier)

**Micro-interactions:**
- Button hover: scale-105 + shadow-xl (duration: 200ms)
- Card hover: lift effect with shadow transition (duration: 300ms)
- Language toggle: slide animation (duration: 250ms)
- Form input focus: border glow expansion (duration: 200ms)

**Loading States:**
- Page load: Centered spinner with pulsing Batyr logo (scale 0.95-1.05, 1s infinite)
- Data fetching: Skeleton screens with shimmer effect (gradient animation)
- Button loading: Spinner replacing text, button width maintained

**Page Transitions:**
- Route changes: Fade crossfade (duration: 300ms)
- Modal open/close: Scale + opacity (duration: 400ms)

## Images Guidance

**Hero Section**: 
- Large, high-quality lifestyle image of elegant blouses on mannequins or models (professional studio setting)
- Aspect: 16:9 on desktop, 4:3 on mobile
- Treatment: 40% dark gradient overlay (from bottom) for text legibility
- Position: background-position center, background-size cover

**Collections**:
- Product photography: Clean white background or subtle lifestyle setting
- Each card: Single featured blouse image, professionally lit
- Modal gallery: 4-6 images per collection (detail shots, full view, fabric close-ups)

**Work Stages**:
- Icon-based illustrations for each step (line-art style, primary color)
- Optional: Small photo thumbnails showing actual factory process

**About/Manufacturing**:
- Factory floor images showcasing modern equipment and skilled workers
- Split-screen layout: Image 50% | Text 50% on desktop

**Trust Elements**:
- Quality certifications/badges (if available)
- Client logos (if applicable)

## Responsive Considerations

**Mobile (< 768px)**:
- Single column layout throughout
- Hero text: Reduced to text-4xl
- Navigation: Full-screen slide-in menu
- Cards: Full-width with 4:3 aspect ratio
- Work stages: Vertical timeline with compact spacing
- Forms: Full-width inputs, larger touch targets (min-h-12)

**Tablet (768px - 1024px)**:
- Two-column grids for collections
- Hero: Balanced text size (text-5xl)
- Work stages: 2x4 grid or horizontal scroll
- Side-by-side content sections (60/40 split)

**Desktop (> 1024px)**:
- Three-column collection grids
- Hero: Full text-7xl with generous padding
- Work stages: Horizontal timeline with all 8 steps visible
- Multi-column footer
- Floating elements with parallax effects

## Admin Panel Design

**Style**: Clean, data-focused dashboard
- Sidebar navigation: Dark theme (220 26% 7%)
- Content area: Light theme with cards
- Tables: Striped rows, hover highlighting
- Forms: Same style as public site but denser spacing
- Tabs: Underline active state with primary color