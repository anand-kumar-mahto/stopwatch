# Modern Stopwatch Application

A feature-rich, responsive stopwatch application with a modern UI/UX design, dark/light theme toggle, and lap time tracking.

## Features

- **Modern UI/UX Design**: Clean, intuitive interface with smooth animations
- **Dark/Light Theme**: Toggle between themes with preference saving
- **Responsive Layout**: Works on all device sizes (mobile, tablet, desktop)
- **Lap Time Tracking**: Record and display lap times with fastest/slowest highlighting
- **Persistent Theme**: Remembers user's theme preference
- **System Theme Detection**: Automatically uses system preference if no saved preference
- **Accessible Design**: Proper contrast and readable fonts
- **Performance Optimized**: Efficient JavaScript implementation

## Technical Implementation

### Core Features

1. **Stopwatch Functionality**:
   - Start, pause, and reset controls
   - Millisecond precision timing
   - Accurate time calculation

2. **Lap Tracking**:
   - Record lap times while stopwatch is running
   - Automatic identification of fastest and slowest laps
   - Visual highlighting of record laps

3. **Theme Management**:
   - CSS variables for consistent theming
   - LocalStorage for preference persistence
   - System preference detection
   - Smooth theme transitions

4. **Responsive Design**:
   - Flexible layout using CSS Flexbox
   - Media queries for different screen sizes
   - Touch-friendly controls

### JavaScript Architecture

The application uses an ES6 class-based approach for clean, maintainable code:

```javascript
class Stopwatch {
    constructor() {
        // DOM Elements
        // State variables
        // Initialize
    }
    
    // Methods for stopwatch functionality
}
```

### CSS Design

- **CSS Variables**: For theme management
- **Flexbox Layout**: For responsive design
- **Animations**: For visual feedback
- **Custom Scrollbars**: For lap time container
- **Hover Effects**: For interactive elements

## Files

- `index.html`: Main HTML structure
- `styles.css`: Complete styling with dark/light themes
- `script.js`: Enhanced JavaScript functionality
- `run_stopwatch.bat`: Windows batch file to run the application
- `README.md`: This documentation

## How to Run the Application

### Method 1: Using the Batch File (Windows)
1. Navigate to the Stopwatch folder
2. Double-click on `run_stopwatch.bat`
3. The application will open in your default browser

### Method 2: Direct HTML Opening
1. Navigate to the Stopwatch folder
2. Double-click on `index.html`
3. The application will open in your default browser

### Method 3: Using Command Line (Windows)
1. Open Command Prompt or PowerShell
2. Navigate to the Stopwatch folder:
   ```
   cd "d:\projects\Web Development\Stopwatch"
   ```
3. Run the batch file:
   ```
   run_stopwatch.bat
   ```

### Method 4: Using Command Line (Alternative)
1. Open Command Prompt or PowerShell
2. Navigate to the Stopwatch folder:
   ```
   cd "d:\projects\Web Development\Stopwatch"
   ```
3. Open in default browser:
   ```
   start index.html
   ```

### Method 5: Manual Browser Opening
1. Open your web browser
2. Press Ctrl+O or Cmd+O
3. Navigate to the Stopwatch folder
4. Select and open `index.html`

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6 JavaScript support required

## Customization

You can easily customize:

1. **Colors**: Modify CSS variables in the `:root` and `[data-theme="dark"]` selectors
2. **Timing**: Adjust the update interval in the `start()` method
3. **Animations**: Modify or add CSS animations
4. **Layout**: Adjust breakpoints in media queries

## Accessibility

- Sufficient color contrast for text
- Semantic HTML structure
- Focus states for interactive elements
- Responsive design for all device sizes

## Performance

- Efficient DOM updates
- Single interval timer
- Minimal reflows and repaints
- Optimized event handling

## Future Enhancements

Potential improvements that could be added:

1. Sound effects for button presses
2. Keyboard shortcuts
3. Export lap times to CSV
4. Split time functionality
5. Multiple stopwatch instances
6. Voice control integration
7. Progressive Web App support