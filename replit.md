# k6 Performance Report Viewer

## Overview
An elegant web application for visualizing k6 performance testing results. Built with React, TypeScript, and shadcn/ui components, following Material Design principles.

## Features
- **Drag-and-drop file upload** for k6 JSON output files
- **Flexible JSON parsing** that adapts to various k6 output formats
- **Interactive visualizations**:
  - Response time distribution (p50, p90, p95, p99)
  - Request rate over time
  - Virtual users ramping
  - Success vs error rates
- **Detailed metrics tables** showing all HTTP metrics with percentiles
- **Comprehensive help system**:
  - Tooltip explanations on summary cards (hover over help icons)
  - Chart descriptions explaining what each visualization shows
  - Interactive metric names in tables with detailed explanations
  - Help modal with complete performance metrics glossary
- **Dark mode support** with persistent theme preference
- **Responsive design** optimized for desktop, tablet, and mobile

## Testing the Application

### Sample File
A sample k6 JSON output file is provided at:
```
attached_assets/sample-k6-output.json
```

You can download this file and upload it to the application to see the visualizations in action.

### Using Your Own k6 Results
1. Run your k6 test with JSON output:
   ```bash
   k6 run --out json=results.json your-test-script.js
   ```
   OR generate a summary JSON after the test completes (k6 automatically creates this)

2. Upload the JSON file to the dashboard

3. The parser will automatically extract and visualize:
   - Test duration and timing
   - Virtual user metrics
   - HTTP request metrics
   - Success/failure rates
   - Response time percentiles

## Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Charts**: Recharts
- **Styling**: Tailwind CSS with custom Material Design theme
- **State Management**: React hooks

### Parser (`client/src/lib/k6Parser.ts`)
The k6 parser is designed to be flexible and handle various k6 output formats:
- Extracts metrics from the `metrics` object
- Calculates summary statistics (duration, VUs, request counts, success rates)
- Generates time-series data for visualizations
- Formats values appropriately (milliseconds for durations, human-readable numbers)
- Handles missing fields gracefully with fallback values

### Components
- **FileUpload**: Drag-and-drop upload zone with progress indication
- **SummaryCard**: Metric display cards with icons and optional tooltips
- **ResponseTimeChart**: Line chart for percentile distribution with explanatory descriptions
- **RequestRateChart**: Area chart for request throughput with explanatory descriptions
- **VirtualUsersChart**: Step chart for VU ramping with explanatory descriptions
- **ErrorRateChart**: Bar chart comparing success vs errors with explanatory descriptions
- **MetricsTable**: Detailed breakdown of all metrics with hoverable explanations
- **MetricsGlossaryDialog**: Comprehensive help modal with full metrics guide
- **ThemeToggle**: Light/dark mode switcher

### Help System (`client/src/lib/metricsGlossary.ts`)
Centralized glossary of all performance testing terms with explanations for:
- Summary metrics (duration, VUs, requests, success rate)
- Response time percentiles (p50, p90, p95, p99)
- HTTP request metrics (duration, waiting, connecting, sending, receiving, blocked, TLS)
- Statistical terms (min, max, avg, med)

## Design Guidelines
The application follows Material Design principles with:
- Roboto and Roboto Mono fonts for consistency
- Clean, data-first layouts
- Consistent spacing (4px, 8px, 12px, 16px)
- Blue primary color scheme (hsl(210, 92%, 45%))
- Subtle elevations and borders
- Professional, tool-focused aesthetic

## Deployment

### Docker Support
The application includes Docker support for easy deployment:
- **Dockerfile**: Multi-stage build for optimized production images
- **DOCKER.md**: Complete guide for building and running with Docker
- See [DOCKER.md](./DOCKER.md) for detailed instructions

### Windows Compatibility
The application can run on Windows with a small manual update:
- **cross-env**: Pre-installed package for cross-platform environment variables
- **Manual setup required**: Update npm scripts in package.json to use cross-env (see SETUP_NOTES.md)
- **WINDOWS.md**: Complete Windows setup and troubleshooting guide
- See [WINDOWS.md](./WINDOWS.md) and [SETUP_NOTES.md](./SETUP_NOTES.md) for details

### Running Locally
```bash
# Development (all platforms)
npm run dev

# Production build
npm run build
npm start
```

## Future Enhancements
- Multi-file comparison for tracking performance trends
- Test run history with persistent storage
- Custom threshold visualization
- PDF export functionality
- Advanced filtering and drill-down capabilities
- Real-time streaming for live test monitoring
