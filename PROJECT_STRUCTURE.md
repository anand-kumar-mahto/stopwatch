# Stopwatch Project Structure

## Directory Contents

```
Stopwatch/
│
├── index.html          # Main HTML file
├── styles.css          # Styling with dark/light themes
├── script.js           # Enhanced JavaScript functionality
├── README.md           # Project documentation
├── PROJECT_STRUCTURE.md # This file
└── run_stopwatch.bat   # Windows batch file to run the application
```

## File Descriptions

### index.html
The main HTML file containing:
- Semantic HTML structure
- Theme toggle switch
- Stopwatch display
- Control buttons (Start, Pause, Reset, Lap)
- Lap times container
- Footer with copyright

### styles.css
Complete styling with:
- CSS variables for theme management
- Dark and light theme definitions
- Responsive layout using Flexbox
- Custom animations and transitions
- Accessible color contrasts
- Mobile-first design approach
- Custom scrollbar styling

### script.js
Enhanced JavaScript functionality:
- ES6 class-based architecture
- Stopwatch core functionality (start, pause, reset)
- Lap time recording and management
- Fastest/slowest lap identification
- Theme preference management
- LocalStorage for persisting user preferences
- System theme detection

### README.md
Comprehensive project documentation including:
- Features overview
- Technical implementation details
- Usage instructions
- Customization options
- Browser support information

### run_stopwatch.bat
Windows batch file that:
- Opens the stopwatch application in the default browser

## Technical Architecture

### HTML Structure
```html
├── container
│   ├── header
│   │   ├── h1 (title)
│   │   └── theme-toggle
│   ├── main
│   │   └── stopwatch-container
│   │       ├── stopwatch-display
│   │       ├── controls
│   │       └── lap-times-container
│   └── footer
```

### CSS Architecture
- CSS Variables for theming
- Mobile-first responsive design
- BEM-like naming convention
- Component-based styling

### JavaScript Architecture
- Class-based implementation
- Single responsibility principle
- Event delegation
- LocalStorage API for persistence
- Modern ES6+ features

## Responsive Breakpoints

- Mobile: 480px and below
- Tablet: 481px to 768px
- Desktop: 769px and above

## Theme Management

The application supports two themes:
1. Light theme (default)
2. Dark theme

Theme preference is stored in localStorage and persists between sessions. The application also detects system theme preference for first-time users.

## Performance Considerations

- Efficient DOM manipulation
- Single setInterval for time updates
- CSS transitions for animations
- Optimized event handling
- Minimal reflows and repaints