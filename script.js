class Stopwatch {
    constructor() {
        // DOM Elements
        this.display = document.getElementById('display');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.lapTimesContainer = document.getElementById('lapTimes');
        this.themeSwitch = document.getElementById('themeSwitch');
        
        // State variables
        this.startTime = 0;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.isRunning = false;
        this.lapTimes = [];
        this.fastestLap = null;
        this.slowestLap = null;
        
        // Initialize the app
        this.init();
    }
    
    init() {
        // Set up event listeners
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.lapBtn.addEventListener('click', () => this.recordLap());
        this.themeSwitch.addEventListener('change', () => this.toggleTheme());
        
        // Load theme preference from localStorage
        this.loadThemePreference();
        
        // Update display
        this.updateDisplay();
    }
    
    formatTime(ms) {
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const milliseconds = Math.floor((ms % 1000) / 10);
        
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
    }
    
    updateDisplay() {
        const currentTime = this.isRunning ? 
            this.elapsedTime + (Date.now() - this.startTime) : 
            this.elapsedTime;
            
        this.display.textContent = this.formatTime(currentTime);
    }
    
    start() {
        if (!this.isRunning) {
            this.startTime = Date.now();
            this.timerInterval = setInterval(() => this.updateDisplay(), 10);
            this.isRunning = true;
            
            // Update button states
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            this.lapBtn.disabled = false;
        }
    }
    
    pause() {
        if (this.isRunning) {
            clearInterval(this.timerInterval);
            this.elapsedTime += Date.now() - this.startTime;
            this.isRunning = false;
            
            // Update button states
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
        }
    }
    
    reset() {
        clearInterval(this.timerInterval);
        this.startTime = 0;
        this.elapsedTime = 0;
        this.isRunning = false;
        this.lapTimes = [];
        this.fastestLap = null;
        this.slowestLap = null;
        
        // Update display
        this.updateDisplay();
        this.lapTimesContainer.innerHTML = '';
        
        // Update button states
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.lapBtn.disabled = true;
    }
    
    recordLap() {
        if (this.isRunning) {
            const currentTime = this.elapsedTime + (Date.now() - this.startTime);
            const lapTime = {
                id: this.lapTimes.length + 1,
                time: currentTime,
                formatted: this.formatTime(currentTime)
            };
            
            this.lapTimes.push(lapTime);
            this.updateLapTimes();
        }
    }
    
    updateLapTimes() {
        // Clear the container
        this.lapTimesContainer.innerHTML = '';
        
        // Find fastest and slowest laps
        this.determineFastestAndSlowestLaps();
        
        // Add laps in reverse order (newest first)
        for (let i = this.lapTimes.length - 1; i >= 0; i--) {
            const lap = this.lapTimes[i];
            const lapElement = document.createElement('p');
            lapElement.textContent = `Lap ${lap.id}: ${lap.formatted}`;
            
            // Add classes for fastest/slowest
            if (this.fastestLap && lap.id === this.fastestLap.id) {
                lapElement.classList.add('fastest');
            } else if (this.slowestLap && lap.id === this.slowestLap.id) {
                lapElement.classList.add('slowest');
            }
            
            this.lapTimesContainer.appendChild(lapElement);
        }
    }
    
    determineFastestAndSlowestLaps() {
        if (this.lapTimes.length === 0) return;
        
        // Calculate lap differences
        const lapDifferences = [];
        let previousTime = 0;
        
        for (let i = 0; i < this.lapTimes.length; i++) {
            const lap = this.lapTimes[i];
            const difference = lap.time - previousTime;
            lapDifferences.push({
                id: lap.id,
                difference: difference
            });
            previousTime = lap.time;
        }
        
        // Find fastest and slowest
        this.fastestLap = lapDifferences.reduce((min, lap) => 
            lap.difference < min.difference ? lap : min, lapDifferences[0]);
            
        this.slowestLap = lapDifferences.reduce((max, lap) => 
            lap.difference > max.difference ? lap : max, lapDifferences[0]);
    }
    
    toggleTheme() {
        if (this.themeSwitch.checked) {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    }
    
    loadThemePreference() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
            this.themeSwitch.checked = true;
        } else if (savedTheme === 'light') {
            document.body.removeAttribute('data-theme');
            this.themeSwitch.checked = false;
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            // Use system preference if no saved preference
            document.body.setAttribute('data-theme', 'dark');
            this.themeSwitch.checked = true;
        }
    }
}

// Initialize the stopwatch when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Stopwatch();
});