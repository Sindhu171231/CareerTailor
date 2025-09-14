# Resume Optimization App Design Guidelines

## Design Approach
**Selected Approach**: Design System (Utility-Focused)
**Justification**: This is a productivity tool where efficiency and professional credibility are paramount. Users need clear workflows and trustworthy visual design.
**System**: Clean, professional interface inspired by Linear and Notion's approach to productivity tools.

## Core Design Elements

### Color Palette
**Primary Colors**:
- Light mode: 220 13% 18% (dark slate)
- Dark mode: 220 13% 91% (light slate)

**Background Colors**:
- Light mode: 0 0% 100% (pure white)
- Dark mode: 220 13% 9% (very dark slate)

**Accent Colors**:
- Success/Download: 142 71% 45% (green)
- Secondary/Edit: 220 13% 69% (medium slate)
- Destructive: 0 84% 60% (red)

### Typography
**Font Family**: Inter (Google Fonts)
**Hierarchy**:
- Headings: 600 weight, sizes from text-xl to text-3xl
- Body: 400 weight, text-sm to text-base
- Captions: 500 weight, text-xs

### Layout System
**Spacing Units**: Tailwind units of 3, 4, 6, and 8
- Container padding: p-6
- Card spacing: gap-4
- Section margins: mb-8
- Button padding: px-4 py-3

### Component Library

**Cards**: White background with subtle shadows (shadow-sm), rounded-lg borders, p-6 padding

**Buttons**:
- Primary (Upload): Solid background with primary color
- Secondary (Edit/Optimize): Outline style with border
- Success (Download): Green background
- Loading states with spinners

**File Upload**: 
- Drag-and-drop zone with dashed borders
- Upload icon and descriptive text
- Visual feedback on hover/drag states

**Forms**:
- Clean input fields with rounded borders
- Proper labels and spacing
- Email input with validation styling

**Resume Preview**:
- Scrollable container with max-height
- Zoom controls (in/out buttons)
- PDF-style background treatment

**Loading States**:
- Subtle spinners (not distracting)
- Loading overlays for API calls
- Progress indicators where appropriate

## Key Design Principles
1. **Professional Credibility**: Clean, minimal design that builds trust
2. **Clear Workflow**: Visual hierarchy guides users through each step
3. **Efficient Interaction**: Minimal clicks, clear CTAs, immediate feedback
4. **Content Focus**: Resume preview is the hero element
5. **Consistent Spacing**: Uniform card layouts and predictable spacing

## Layout Structure
- Single-page application with step-by-step workflow
- Card-based sections for each major function
- Centered layout with max-width container
- Generous whitespace between sections

## Animations
Use sparingly - only for:
- Loading spinners during API calls
- Subtle hover states on interactive elements
- Smooth transitions for showing/hiding content

This design prioritizes professional functionality over visual flair, ensuring users can efficiently optimize their resumes with confidence in the tool's reliability.