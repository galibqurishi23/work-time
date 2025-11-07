# Planning Guide

A mobile-first job time and earnings tracker that helps freelancers and hourly workers log their work sessions, automatically calculate earnings with tax deductions, and view monthly earning reports with configurable default settings.

**Experience Qualities**: 
1. **Efficient** - Quick job entry with minimal taps using saved default settings, focusing on speed and ease of logging work sessions
2. **Transparent** - Clear visibility of earnings, hours worked, and tax calculations at all times with prominent monthly summary
3. **Reliable** - Persistent data storage that never loses work history, with accurate calculations

**Complexity Level**: Light Application (multiple features with basic state)
  - Features include job logging, earnings calculation, tax handling, monthly reporting, and settings management with persistent storage

## Essential Features

### Settings Management
- **Functionality**: Configure default hourly rate, tax percentage, break duration, and whether breaks are paid or unpaid to auto-populate in job entry form
- **Purpose**: Streamline job entry by reducing repeated data entry for consistent rates and break patterns
- **Trigger**: User taps settings icon in header
- **Progression**: Tap Settings → View current defaults → Modify hourly rate → Modify tax % → Set break duration → Toggle paid/unpaid break → Save → Defaults used in future job entries
- **Success criteria**: Settings persist across sessions and pre-fill job entry form correctly, break calculations respect paid/unpaid status

### Job Entry Form
- **Functionality**: Capture date, start time, end time, break duration (defaults from settings), hourly rate (defaults from settings), and tax percentage (defaults from settings) for each work session
- **Purpose**: Enable quick logging of completed work to track earnings with accurate break deductions
- **Trigger**: User taps floating "Add Job" button
- **Progression**: Tap Add Job → Fill date field → Set start time → Set end time → Set break duration → Verify/adjust hourly rate → Verify/adjust tax % → Save → Job added to list with calculated earnings (accounting for paid/unpaid break status)
- **Success criteria**: Job is saved with all data, hours and net earnings are calculated correctly with break deductions applied when breaks are unpaid, defaults pre-populate form

### Monthly Summary Dashboard
- **Functionality**: Show current month's total hours worked and net earnings prominently at top of app
- **Purpose**: Provide immediate visibility of current month performance
- **Trigger**: Automatically displays current month's data on app load
- **Progression**: App opens → Shows current month name → Displays hours worked and net earnings for this month → Updates in real-time as jobs added/removed
- **Success criteria**: Correctly filters to current month only, updates immediately when jobs change

### Job List View
- **Functionality**: Display all logged jobs with date, hours worked, rate, and net pay
- **Purpose**: Provide quick overview of all work sessions
- **Trigger**: Default view below dashboard
- **Progression**: Scroll down → Shows chronological list of jobs → User can see each job's compact details → Can delete jobs if needed → Can filter by month
- **Success criteria**: All jobs display correctly with accurate calculations, sorted by date

### Monthly Filter
- **Functionality**: Filter job history by selected month using dropdown
- **Purpose**: Help users review past months and compare earnings over time
- **Trigger**: User selects a month from dropdown in job history section
- **Progression**: Tap month selector → View available months → Select month → See filtered jobs for that month
- **Success criteria**: Correctly filters jobs by selected month, only shows months with jobs

## Edge Case Handling

- **Invalid time entries**: Start time after end time - show validation error and prevent save
- **Missing fields**: Required fields empty - disable save button until all filled
- **Overnight shifts**: Jobs spanning midnight - calculate hours correctly across date boundary
- **Empty states**: No jobs logged - show helpful message encouraging first entry
- **Zero/negative rates**: Prevent entry of invalid hourly rates or tax percentages
- **No settings configured**: Provide sensible defaults (hourly rate: £25, tax: 20%, break: 30 minutes unpaid)
- **Break duration**: Prevent negative break durations, handle zero breaks gracefully
- **Paid breaks**: When breaks are marked as paid, break duration does not reduce worked hours

## Design Direction

The design should feel modern, mobile-native, and efficient - like a personal finance app that's quick to use daily. Clean mobile-first interface with bold typography for key numbers, using a vibrant color palette that feels energizing and positive about tracking earnings.

## Color Selection

Analogous (adjacent colors on the color wheel) - Using purple-to-blue gradient for a modern, energetic feel with green accents for earnings

- **Primary Color**: Vibrant Purple-Blue (oklch(0.42 0.18 265)) - Conveys modernity, energy, and digital-forward thinking
- **Secondary Colors**: Light Gray backgrounds (oklch(0.92 0.02 250)) for subtle distinction and breathing room
- **Accent Color**: Fresh Green (oklch(0.55 0.20 160)) - Represents earnings, growth, and positive outcomes
- **Foreground/Background Pairings**: 
  - Background (Very Light Gray oklch(0.98 0.005 250)): Dark text (oklch(0.15 0.01 250)) - Ratio 17.2:1 ✓
  - Card (White oklch(1 0 0)): Dark text (oklch(0.15 0.01 250)) - Ratio 18.5:1 ✓
  - Primary (Vibrant Purple oklch(0.42 0.18 265)): White text (oklch(0.99 0 0)) - Ratio 8.1:1 ✓
  - Secondary (Light Gray oklch(0.92 0.02 250)): Dark text (oklch(0.15 0.01 250)) - Ratio 14.2:1 ✓
  - Accent (Fresh Green oklch(0.55 0.20 160)): White text (oklch(0.99 0 0)) - Ratio 5.2:1 ✓
  - Muted (oklch(0.95 0.01 250)): Muted text (oklch(0.48 0.01 250)) - Ratio 6.8:1 ✓

## Font Selection

Modern, geometric sans-serif that ensures numbers are highly legible with tabular numerals for aligned financial data - Inter font for its excellent readability and contemporary mobile feel

- **Typographic Hierarchy**: 
  - H1 (App Title): Inter SemiBold/18px/tight letter spacing
  - H2 (Section Headers): Inter Medium/12px/uppercase/wide tracking
  - Body (Job Details): Inter Regular/14px/relaxed spacing (1.5)
  - Financial Figures (Large): Inter Bold/32px/tabular numerals
  - Financial Figures (Small): Inter SemiBold/14px/tabular numerals
  - Labels: Inter Regular/10px/uppercase with wider tracking

## Animations

Minimal and purposeful animations that make the app feel responsive without slowing down frequent use - focus on immediate feedback and smooth state changes

- **Purposeful Meaning**: Quick fade-ins for new jobs, subtle press feedback on buttons, smooth dialog open/close transitions
- **Hierarchy of Movement**: Prioritize feedback on save actions, minimal animation elsewhere to maintain speed

## Component Selection

- **Components**: 
  - Card (for job entries, summary dashboard, and settings)
  - Input (for all form fields with proper mobile input types)
  - Button (floating action button for add, icon button for settings)
  - Dialog (for job entry form and settings on mobile)
  - Select (for month filtering in job history)
  - Label (for form field labels)
  - Switch (for paid/unpaid break toggle)
  
- **Customizations**: 
  - Compact job card component with grid layout for mobile
  - Floating circular action button that collapses to icon-only on mobile
  - Two-column stat cards for prominent dashboard display
  - Currency and hours formatting utilities
  
- **States**: 
  - Buttons: Primary floating button with purple, hover lifts slightly, active presses, disabled when form invalid
  - Inputs: Focus state with purple ring, error state with red border, proper mobile keyboards (number, time, date)
  - Cards: Subtle shadow with gradient background for depth
  
- **Icon Selection**: 
  - Plus (for add job action)
  - Clock (for time-related info)
  - CurrencyPound (for GBP earnings display)
  - Calendar (for month selection)
  - Trash (for delete action)
  - Gear (for settings)
  - Briefcase (for app icon)
  
- **Spacing**: 
  - Container padding: px-4 py-4 (16px) on mobile
  - Card gaps: gap-3 between elements for mobile compactness
  - Section spacing: space-y-4 for mobile, space-y-6 for larger screens
  - Form field spacing: space-y-4 for inputs
  
- **Mobile**: 
  - Mobile-first design with single column throughout
  - Floating circular "Add Job" button for thumb accessibility (bottom-right)
  - Full-screen dialog for forms on mobile
  - 2-column grid for summary stats
  - Touch-friendly minimum 44px tap targets
  - Compact card design to show more jobs on screen
  - Settings accessible via icon button in header
