# AI Quiz Generator - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Quizizz and Kahoot's playful, engaging educational interfaces while maintaining simplicity for beginner-friendly implementation. The design prioritizes one primary element per screen to reduce cognitive load and enhance focus during quiz-taking.

## Core Design Principles
1. **Progressive Disclosure**: One major element dominates each screen (topic input, single question, results)
2. **Playful Professionalism**: Educational but engaging, serious about learning but fun in presentation
3. **Clarity Over Complexity**: Minimal UI elements with clear visual hierarchy

## Typography System

**Font Families**: 
- Primary: 'Inter' or 'DM Sans' (Google Fonts) for UI elements, buttons, labels
- Headings: 'Poppins' (Google Fonts) for quiz titles and page headings

**Type Scale**:
- Hero/Page Titles: text-4xl to text-5xl, font-bold
- Question Text: text-2xl to text-3xl, font-semibold
- Answer Options: text-lg, font-medium
- Body/Feedback Text: text-base, font-normal
- Micro-copy (timer, progress): text-sm, font-medium

## Layout System

**Spacing Primitives**: Consistent use of Tailwind units - 4, 6, 8, 12, 16 for padding/margins (p-4, m-6, gap-8, py-12, px-16, etc.)

**Container Structure**:
- Max-width: max-w-4xl for quiz containers, max-w-6xl for landing/results pages
- Centered layouts: mx-auto for horizontal centering
- Vertical spacing: py-12 to py-20 between major sections

**Grid Patterns**:
- Answer options: 2-column grid on desktop (grid-cols-1 md:grid-cols-2)
- Results analytics: 3-4 column grid for stats (grid-cols-2 lg:grid-cols-4)
- Single column for question display (focused attention)

## Page-by-Page Layout Specifications

### 1. Landing/Topic Input Page
**Structure**:
- Centered hero section (not full viewport, natural height with py-20)
- Large heading introducing the quiz generator
- Prominent input field (w-full max-w-2xl) with generous padding (p-4 to p-6)
- Primary CTA button below input
- Optional: 3-column feature cards below (icons + short descriptions of AI generation, instant feedback, analytics)

**Input Field Design**:
- Large, rounded corners (rounded-xl)
- Subtle border with focus state enhancement
- Placeholder text with examples
- Icon prefix (search or sparkles icon from Heroicons)

### 2. Quiz Generation Loading State
**Structure**:
- Centered card (max-w-xl)
- Animated loading indicator (pulsing dots or spinner)
- Encouraging text ("Generating your personalized quiz...")
- Progress message if applicable

### 3. Quiz Interface (Main Experience)

**Top Navigation Bar**:
- Fixed or sticky header with logo/title on left
- Progress bar showing question X of Y (full-width, slim, positioned at very top or below header)
- Optional timer display on right

**Question Card**:
- Large centered card (max-w-3xl) with generous padding (p-8 to p-12)
- Question number badge (top-left corner)
- Question text prominently displayed
- Answer options in 2-column grid with ample spacing (gap-4)
- Each option as a clickable card with hover states
- Bottom navigation: Previous (secondary style) and Next (primary style) buttons with space-between alignment

**Answer Option Cards**:
- Full-width within grid cell
- Rounded corners (rounded-lg)
- Padding (p-4 to p-6)
- Distinct unselected, selected, and hover states
- Letter prefix (A, B, C, D) in a small badge or bold text
- Icon indication when selected (checkmark from Heroicons)

### 4. Results/Feedback Page

**Hero Section**:
- Centered score display with large numbers (text-6xl for score)
- Congratulatory or encouraging message
- Visual celebration element (confetti effect or success icon)

**Analytics Grid** (3-4 columns on desktop):
- Score card (X/Y correct)
- Percentage card
- Time per question average
- Streak or accuracy metric

**Question Review Section**:
- Accordion or expandable cards for each question
- Show user's answer vs. correct answer
- AI-generated explanation card (distinct visual treatment, perhaps with subtle background)
- Icon indicators (checkmark for correct, X for incorrect from Heroicons)

**AI Encouragement Section**:
- Dedicated card with AI-generated personalized feedback
- Highlight strengths and improvement areas
- CTA to retake quiz or generate new quiz

**Bottom Actions**:
- Primary: "Generate New Quiz" button
- Secondary: "Review Mistakes" or "Save Results" button

### 5. Optional Dark Mode Toggle
- Positioned in top-right corner of navigation
- Icon toggle (sun/moon from Heroicons)
- Smooth transition between modes

## Component Library

### Buttons
**Primary Button**:
- Rounded (rounded-lg to rounded-xl)
- Bold text (font-semibold)
- Generous padding (px-8 py-3 to px-10 py-4)
- Hover: slight scale transform (hover:scale-105) and shadow enhancement

**Secondary Button**:
- Outlined style or ghost style
- Same dimensions as primary
- Subtle hover state

### Cards
**Standard Card**:
- Rounded corners (rounded-xl)
- Subtle shadow (shadow-md to shadow-lg)
- Padding (p-6 to p-8)
- Hover: slight shadow increase for interactive cards

**Question Card** (special treatment):
- Larger padding (p-8 to p-12)
- More prominent shadow
- Transition effects on appearance

### Icons
**Library**: Heroicons (via CDN)
**Usage**:
- Navigation: arrow-left, arrow-right
- Feedback: check-circle, x-circle
- UI elements: sparkles (AI), clock (timer), chart-bar (analytics)
- Size: w-5 h-5 for inline, w-6 h-6 for standalone, w-8 h-8 for large

### Progress Indicators
**Progress Bar**:
- Full-width, height of h-2 to h-3
- Rounded ends (rounded-full)
- Animated width transition (transition-all duration-300)

**Loading Spinner**:
- Centered in container
- Moderate size (w-12 h-12)
- Smooth animation

## Animations & Transitions

**Minimal Animation Philosophy**: Use animations sparingly for feedback, not decoration

**Approved Animations**:
- Card entrance: Subtle fade-in and slide-up on question change (300ms)
- Button interactions: Scale on hover (hover:scale-105)
- Progress bar: Width transition (300ms)
- Answer selection: Quick color/border transition (150ms)
- Results reveal: Staggered fade-in for analytics cards (each delayed by 100ms)

**Forbidden**:
- Continuous background animations
- Distracting parallax effects
- Over-the-top celebration animations

## Responsive Behavior

**Mobile (base to md)**:
- Single column layouts throughout
- Answer options stack vertically (grid-cols-1)
- Reduced padding (p-4 instead of p-8)
- Smaller typography scale (text-2xl instead of text-4xl for headings)
- Bottom-fixed navigation for quiz interface

**Desktop (lg and up)**:
- Multi-column where appropriate (answers, analytics)
- Larger card dimensions
- More generous spacing
- Hover states activated

## Images

**Hero Section Image**: 
- **Placement**: Landing page hero section, positioned to the right of the main heading and input form (2-column layout on desktop)
- **Description**: Illustrated or minimalist graphic showing people taking quizzes on devices, brain with connections/circuits suggesting AI, or abstract geometric shapes representing knowledge/learning
- **Treatment**: Soft, modern illustration style matching the playful-professional tone
- **Size**: Square or 4:3 aspect ratio, approximately 400-500px width on desktop
- **Mobile**: Stacks below text content or hidden on smallest screens

**No other images required** - The interface relies on iconography, typography, and card-based layouts rather than photography.

## Accessibility Foundations
- Maintain WCAG AA contrast ratios (will be verified in color implementation)
- All interactive elements have focus states (focus:ring-2 focus:ring-offset-2)
- Form inputs have associated labels (even if visually hidden)
- Icon buttons include aria-labels
- Keyboard navigation supported (Tab, Enter, Arrow keys for quiz navigation)

This design creates an engaging, educational experience that balances playfulness with clarity, ensuring users remain focused on learning while enjoying the quiz-taking process.