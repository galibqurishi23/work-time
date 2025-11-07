# Planning Guide

A mobile-first job time and earnings tracker that helps freelancers and hourly workers log their work sessions, automatically calculate earnings with tax deductions, and view monthly earning reports.

**Experience Qualities**: 
1. **Efficient** - Quick job entry with minimal taps, focusing on speed and ease of logging work sessions
2. **Transparent** - Clear visibility of earnings, hours worked, and tax calculations at all times
3. **Reliable** - Persistent data storage that never loses work history, with accurate calculations

**Complexity Level**: Light Application (multiple features with basic state)
  - Features include job logging, earnings calculation, tax handling, and monthly reporting with persistent storage

## Essential Features

### Job Entry Form
- **Functionality**: Capture date, start time, end time, hourly rate, and tax percentage for each work session
- **Purpose**: Enable quick logging of completed work to track earnings
- **Trigger**: User taps "Add Job" button
- **Progression**: Tap Add Job → Fill date field → Set start time → Set end time → Enter hourly rate → Enter tax % → Save → Job added to list with calculated earnings
- **Success criteria**: Job is saved with all data, hours and net earnings are calculated correctly

### Job List View
- **Functionality**: Display all logged jobs with date, hours worked, gross pay, tax amount, and net pay
- **Purpose**: Provide quick overview of all work sessions and earnings
- **Trigger**: Default view on app load
- **Progression**: App opens → Shows chronological list of jobs → User can see each job's details → Can delete jobs if needed
- **Success criteria**: All jobs display correctly with accurate calculations, sorted by date

### Earnings Dashboard
- **Functionality**: Show total hours worked, total gross earnings, total tax deducted, and total net earnings
- **Purpose**: Provide at-a-glance summary of overall earnings
- **Trigger**: Automatically updates as jobs are added/removed
- **Progression**: Dashboard displays → Updates in real-time → Shows cumulative totals
- **Success criteria**: All totals are accurate and update immediately when jobs change

### Monthly Report
- **Functionality**: Filter and display earnings by selected month
- **Purpose**: Help users understand their monthly income for budgeting and tax purposes
- **Trigger**: User selects a month from dropdown
- **Progression**: Select month → View filtered jobs → See monthly totals → Can switch to different months
- **Success criteria**: Correctly filters jobs by month and shows accurate monthly totals

## Edge Case Handling

- **Invalid time entries**: Start time after end time - show validation error and prevent save
- **Missing fields**: Required fields empty - disable save button until all filled
- **Overnight shifts**: Jobs spanning midnight - calculate hours correctly across date boundary
- **Empty states**: No jobs logged - show helpful message encouraging first entry
- **Zero/negative rates**: Prevent entry of invalid hourly rates or tax percentages

## Design Direction

The design should feel professional, trustworthy, and efficient - like a financial tool that takes your earnings seriously. Clean and minimal interface with clear typography for numbers, using a calm color palette that conveys stability and reliability.

## Color Selection

Complementary (opposite colors) - Using blue for trust/professionalism and warm accents for positive earnings feedback

- **Primary Color**: Deep Blue (oklch(0.45 0.15 250)) - Conveys trust, professionalism, and financial stability
- **Secondary Colors**: Light Blue-Gray backgrounds (oklch(0.96 0.01 250)) for subtle distinction and hierarchy
- **Accent Color**: Emerald Green (oklch(0.65 0.15 160)) - Represents earnings, growth, and positive financial outcomes
- **Foreground/Background Pairings**: 
  - Background (White #FEFEFE): Dark text (oklch(0.2 0 0)) - Ratio 16.5:1 ✓
  - Card (Light Blue-Gray oklch(0.96 0.01 250)): Dark text (oklch(0.2 0 0)) - Ratio 15.8:1 ✓
  - Primary (Deep Blue oklch(0.45 0.15 250)): White text (oklch(0.99 0 0)) - Ratio 7.2:1 ✓
  - Secondary (Lighter Blue oklch(0.88 0.05 250)): Dark text (oklch(0.2 0 0)) - Ratio 12.1:1 ✓
  - Accent (Emerald oklch(0.65 0.15 160)): White text (oklch(0.99 0 0)) - Ratio 4.8:1 ✓
  - Muted (oklch(0.92 0.01 250)): Muted text (oklch(0.5 0 0)) - Ratio 5.2:1 ✓

## Font Selection

Professional sans-serif that ensures numbers are highly legible with clear distinction between similar characters (0 vs O, 1 vs l), using tabular numerals for aligned columns of financial data - Inter font for its excellent number legibility and modern feel

- **Typographic Hierarchy**: 
  - H1 (App Title): Inter SemiBold/24px/tight letter spacing
  - H2 (Section Headers): Inter Medium/18px/normal spacing
  - H3 (Card Titles): Inter Medium/16px/normal spacing
  - Body (Job Details): Inter Regular/14px/relaxed spacing (1.5)
  - Financial Figures: Inter SemiBold/16px/tabular numerals for alignment
  - Small Text (Labels): Inter Regular/12px/uppercase with wider tracking

## Animations

Subtle and functional animations that provide feedback without slowing down frequent job entry - focusing on micro-interactions that confirm actions and smooth transitions between views

- **Purposeful Meaning**: Quick fade-ins for new jobs added to list, subtle scale on button press for tactile feedback, smooth height transitions when expanding/collapsing monthly reports
- **Hierarchy of Movement**: Prioritize feedback on save actions and calculations updating, minimal animation on navigation to keep the app feeling fast and responsive

## Component Selection

- **Components**: 
  - Card (for job entries and summary dashboard)
  - Input (for hourly rate and tax percentage with number formatting)
  - Button (for primary "Add Job" action and secondary actions)
  - Dialog (for job entry form on mobile)
  - Select (for month filtering in reports)
  - Separator (to divide sections clearly)
  - Badge (for displaying job status or calculated values)
  - Calendar (for date selection with date-fns integration)
  
- **Customizations**: 
  - Custom job card component with calculated fields
  - Time picker inputs for start/end times
  - Currency formatting utility for monetary values
  - Custom stats cards for dashboard metrics
  
- **States**: 
  - Buttons: Primary add button with accent color, hover lifts slightly, active state presses down, disabled when form invalid
  - Inputs: Focus state with blue ring, error state with red border for validation, success checkmark for valid entries
  - Cards: Subtle hover shadow on job cards, selected state for active month filter
  
- **Icon Selection**: 
  - Plus (for add job action)
  - Clock (for time-related fields)
  - CurrencyDollar (for earnings)
  - Calendar (for date selection)
  - Trash (for delete action)
  - ChartBar (for reports section)
  
- **Spacing**: 
  - Container padding: p-4 (16px) on mobile, p-6 (24px) on larger screens
  - Card gaps: gap-4 between elements
  - Section spacing: space-y-6 between major sections
  - Form field spacing: space-y-4 for related inputs
  
- **Mobile**: 
  - Mobile-first design with single column layout
  - Bottom-fixed "Add Job" button for thumb accessibility
  - Full-screen dialog for job entry form on mobile
  - Stacked stat cards on mobile, grid on tablet+
  - Touch-friendly minimum 44px tap targets
  - Collapsible monthly report sections to save screen space
