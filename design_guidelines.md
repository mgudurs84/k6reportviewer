# k6 Reports Visualization - Design Guidelines

## Design Approach

**Selected Framework:** Material Design System (Material UI v5)
**Rationale:** Utility-focused dashboard for performance data analysis requiring established patterns for data-dense interfaces. Material Design excels at information hierarchy, data presentation, and professional tool aesthetics.

**Core Principles:**
- Clarity over decoration: Information must be immediately scannable
- Progressive disclosure: Summary → Details on demand
- Data-first design: Charts and metrics are the heroes, not visual flourishes

## Typography System

**Font Stack:** Roboto (Material UI default)
- Display/Headers: Roboto Medium (500), sizes 32px, 24px, 20px
- Body text: Roboto Regular (400), 16px for content, 14px for labels
- Data/Metrics: Roboto Mono for numerical values (consistency in tabular data)
- Caption/Helper: Roboto Regular 12px

**Hierarchy Rules:**
- Page titles: h4 variant
- Section headers: h5 variant  
- Card titles: h6 variant
- Metric labels: body2 variant
- Large metric values: h3 variant with Roboto Mono

## Layout System

**Spacing Primitives:** Tailwind units 2, 4, 8, 12, 16
- Component padding: p-4 to p-8
- Card spacing: gap-4 to gap-6
- Section margins: my-8 to my-12
- Tight groups: gap-2

**Grid Structure:**
- Dashboard container: max-w-7xl mx-auto px-4
- Summary cards: 3-4 column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Chart sections: 2-column when comparing metrics (grid-cols-1 lg:grid-cols-2)
- Single large charts: Full-width within container

## Component Library

### Upload Zone
- Prominent card positioned at top when no data loaded
- Large dropzone (min-height: 300px) with dashed border
- File icon centered with clear "Drop JSON file or click to browse" messaging
- Accepted file type indicator (.json)
- File upload progress indicator when processing

### Summary Cards (Top Section)
Four cards displaying key metrics:
1. Test Duration (total time, start/end timestamps)
2. Virtual Users (peak, average with small sparkline)
3. Total Requests (count, requests/sec)
4. Success Rate (percentage with pass/fail indicator)

Card anatomy: Icon, metric value (large), label (small), optional trend indicator

### Interactive Charts Section
**Chart Library:** Recharts or MUI X Charts (native Material UI integration)

Primary visualizations:
1. **Response Time Timeline** - Line chart showing p50, p90, p95, p99 over test duration
2. **Request Rate** - Area chart of requests per second
3. **Virtual Users Over Time** - Stepped line showing VU ramping
4. **Error Rate** - Combined chart showing errors vs successful requests

Chart specifications:
- Consistent height: 300-400px per chart
- Grid lines for readability
- Interactive tooltips on hover
- Legend positioned top-right
- Responsive width (100% of container)

### Metrics Breakdown Tables
Material UI DataGrid or Table component:
- HTTP metrics: Status code distribution, request counts
- Percentile table: p50, p75, p90, p95, p99 values for response times
- Checks/Thresholds: Pass/fail status with descriptive labels
- Sortable columns, fixed header on scroll

### Detail Panels (Expandable)
Accordion components for:
- Test configuration details
- Environment information  
- Custom metrics (if present in JSON)
- Raw data explorer (collapsible JSON viewer)

## Page Structure

**Layout Flow (top to bottom):**
1. App Bar: Title "k6 Performance Report Viewer" + file info when loaded
2. Upload Section: Prominent when empty, compact summary when data loaded
3. Summary Cards Grid: 4-column overview metrics
4. Charts Section: 2x2 grid of primary visualizations
5. Detailed Metrics Tables: Full-width data tables
6. Advanced Metrics: Expandable accordions

**Responsive Behavior:**
- Desktop (lg): 4-column cards, 2-column charts
- Tablet (md): 2-column cards, 1-column charts  
- Mobile (base): Single column stack

## Visual Patterns

**Card Elevation:** Use Material UI elevation={2} for cards, elevation={0} for tables
**Borders:** Minimal - rely on elevation and spacing for separation
**Icons:** Material Icons CDN, use sparingly for metric categories (Timer, People, CheckCircle, Error)
**Status Indicators:** Chip components for pass/fail, severity levels
**Loading States:** Circular progress centered when processing JSON

## Data Visualization Principles

**Chart Consistency:**
- All time-series use consistent X-axis (test timeline)
- Percentile lines use distinct but harmonious stroke widths
- Responsive legends that stack on mobile

**Metric Emphasis:**
- Critical metrics (errors, p99) get visual prominence
- Success metrics use affirmative visual treatment
- Comparative metrics shown side-by-side

**No Images Required:** This is a data-focused dashboard - no hero images or decorative photography needed. Visual interest comes from well-designed charts and clean data presentation.