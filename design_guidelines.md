# Design Guidelines: "Death Reflections" Starfield Application

## Design Approach

**Selected Approach:** Custom Artistic Experience
This contemplative, philosophical application requires a unique visual language that balances poetic beauty with usability. Drawing inspiration from interactive art installations and cosmic visualization tools, the design prioritizes atmospheric immersion while maintaining clear interaction patterns.

**Core Principles:**
- Atmospheric immersion: Create a meditative, night-sky environment
- Elegant revelation: Quotes emerge gracefully on interaction
- Purposeful simplicity: Minimal UI that doesn't compete with the starfield
- Tactile curiosity: Encourage exploration through subtle visual cues

---

## Layout System

**Canvas Structure:**
- Full viewport experience (100vh, 100vw) - the entire screen is the interactive canvas
- No traditional header/footer - seamless edge-to-edge starfield
- Doodle figure anchored to bottom center (bottom-8 to bottom-12)
- Floating submission count or subtle branding in top corners (optional: top-4, left-4 or right-4)

**Spacing Primitives:**
Use Tailwind units: **2, 4, 6, 8, 12, 16, 24** for consistent rhythm
- Star spacing: randomized but minimum 16-24px apart for hover targets
- Modal padding: p-8 to p-12
- Form element spacing: gap-6 between fields
- Tooltip offset: 8-12px from star position

---

## Typography

**Font Families:**
- Primary (Quotes): Serif font via Google Fonts - "Crimson Text" or "Lora" (elegant, readable)
- Secondary (UI/Forms): Sans-serif - "Inter" or "DM Sans" (clean, modern)

**Type Scale:**
- Star tooltip quotes: text-base to text-lg (16-18px)
- Quote attribution: text-sm (14px), italic
- Modal headings: text-2xl to text-3xl (24-30px)
- Form labels: text-sm (14px)
- Button text: text-base (16px)

**Hierarchy:**
- Quote text: Regular weight, generous line-height (1.7-1.8)
- Authors/sources: Lighter weight, smaller size, subtle emphasis
- Headings: Medium to semibold weight

---

## Component Library

### 1. Star System
**Visual Treatment:**
- Stars: Small circles/dots (4-8px diameter) with subtle glow/blur effect
- Inactive state: Semi-transparent, gentle pulsing animation (2-3s duration, very subtle)
- Hover state: Slight scale increase (1.1-1.2x), increased opacity
- Active/clicked state: Brief pulse animation

**Distribution:**
- 30-50 stars visible on initial load (responsive to viewport size)
- Scattered using randomized positioning
- Larger viewport = more stars proportionally
- Minimum spacing between stars enforced for usability

### 2. Quote Tooltip
**Structure:**
- Appears on hover with 200-300ms delay
- Positioned near cursor/star with smart boundary detection
- Max-width: max-w-sm to max-w-md (384-448px)
- Background: Semi-transparent panel with backdrop blur
- Padding: p-4 to p-6
- Border radius: rounded-lg

**Content Layout:**
- Quote text: Leading element, serif font
- Attribution: Below quote, separated by small gap (mt-2), italic, smaller size
- Source tag: If available, minimal badge (rounded-full, px-2, py-1, text-xs)

### 3. Abstract Doodle Figure
**Visual Style:**
- SVG-based illustration, hand-drawn aesthetic
- Height: 120-180px (scales responsively)
- Composition: Abstract humanoid form made of flowing lines, loops, organic shapes
- Animation: Gentle breathing/pulsing effect (3-4s duration)
- Hover state: Slight scale or line animation suggesting interactivity

**Positioning:**
- Fixed to bottom center: bottom-8, left-1/2, -translate-x-1/2
- Above page fold, always visible
- Clickable area extends slightly beyond visual bounds for easier interaction

### 4. Submission Modal
**Layout:**
- Centered overlay: fixed, inset-0 with backdrop
- Modal container: max-w-lg to max-w-xl
- Backdrop: Semi-transparent with blur effect
- Entry animation: Fade + gentle scale (0.95 to 1)

**Form Structure:**
- Heading: "Share Your Reflection" (text-2xl, mb-6)
- Textarea: rows={4-6}, full width, rounded borders
- Character counter: Below textarea, text-sm
- Two input options via tabs/radio:
  - "Death is..." prompt
  - "People die when..." prompt
- Optional author/attribution field (text input)
- Action buttons: Submit (primary) + Cancel (secondary), gap-3

**Form Styling:**
- Inputs: Solid borders, rounded-md, p-3
- Focus states: Ring effect, slightly elevated
- Labels: text-sm, mb-2, medium weight

### 5. Toast/Confirmation
After successful submission:
- Small toast notification: top-4, right-4
- Auto-dismiss after 3-4 seconds
- Success message: "Your reflection has been added to the sky"
- Minimal design: px-4, py-3, rounded-lg

---

## Interaction Patterns

**Star Interactions:**
1. Hover: Tooltip appears with quote
2. Tooltip persists while hovering quote text itself
3. Tooltip disappears on mouse leave (100-200ms delay)
4. Mobile: Tap to show/hide tooltip (toggle behavior)

**Doodle Figure:**
1. Idle: Subtle animation loop
2. Hover: Enhanced animation or glow effect
3. Click: Opens submission modal with smooth transition
4. Modal appears with overlay

**Submission Flow:**
1. Click doodle → Modal opens
2. Select quote type (radio buttons or tabs)
3. Fill textarea (required)
4. Optional: Add attribution
5. Submit → Toast confirmation → New star appears in sky with animation
6. Modal closes automatically

---

## Responsive Behavior

**Desktop (lg and up):**
- Full starfield experience
- 40-50 stars
- Doodle figure: Full size (150-180px)
- Tooltips: max-w-md

**Tablet (md):**
- 25-35 stars
- Doodle figure: Medium size (120-150px)
- Tooltips: max-w-sm

**Mobile (base):**
- 15-25 stars
- Doodle figure: Smaller (100-120px)
- Tap-based tooltip interaction
- Modal: Full width with side margins (mx-4)

---

## Accessibility

- Stars: Keyboard navigable with tab index
- Tooltips: Accessible via focus state, not just hover
- Modal: Focus trap, ESC to close, focus returns to trigger
- ARIA labels: "Quote star", "Share your thoughts button"
- Sufficient contrast for text against backgrounds
- Touch targets: Minimum 44x44px for mobile

---

## Visual Atmosphere

**Background:**
- Deep black/near-black base as specified in requirements
- Optional: Subtle gradient or texture for depth
- No distracting patterns that compete with stars

**Lighting Effects:**
- Star glow: Soft, subtle
- Tooltip panels: Gentle inner glow or border highlight
- Doodle figure: Minimal glow/highlight on hover

**Motion:**
- All animations: Subtle, slow, contemplative (avoid jarring movements)
- Easing: ease-in-out for organic feel
- Duration: 200-400ms for interactions, 2-4s for ambient animations

---

This design creates a meditative, poetic experience that honors the contemplative nature of the content while maintaining clear, intuitive interactions.