const rangeInput = document.getElementById('custom-range');
const rangeContainer = document.querySelector('.range-container');

// --- INITIALIZATION ---

/**
 * Creates and inserts the value bubble element into the DOM.
 */
function createValueBubble() {
    const bubble = document.createElement('div');
    bubble.id = 'value-bubble';
    bubble.classList.add('value-bubble');
    rangeContainer.appendChild(bubble);
    return bubble;
}

const valueBubble = createValueBubble();

// --- CORE FUNCTIONS ---

/**
 * Calculates the percentage position and updates the slider's appearance.
 */
function updateSlider() {
    const value = parseFloat(rangeInput.value);
    const min = parseFloat(rangeInput.min);
    const max = parseFloat(rangeInput.max);
    
    // 1. Calculate the percentage progress
    const percent = ((value - min) / (max - min)) * 100;

    // 2. Update the track background (simulating fill color)
    // This uses a linear gradient to draw the "filled" part and the "unfilled" part.
    const trackBackground = `linear-gradient(to right, #4f46e5 0%, #4f46e5 ${percent}%, #e5e7eb ${percent}%, #e5e7eb 100%)`;

    // Apply the custom gradient (Note: this often requires vendor prefixes for cross-browser support)
    rangeInput.style.background = trackBackground;
    
    // 3. Update the value bubble text
    valueBubble.textContent = value;

    // 4. Calculate Bubble Position
    
    // Get slider dimensions and position
    const inputRect = rangeInput.getBoundingClientRect();
    const containerRect = rangeContainer.getBoundingClientRect();
    
    // Calculate the pixel position of the thumb (relative to the container)
    // The calculation adjusts for the width of the thumb itself (24px)
    // We add a small offset (8px) to account for the bubble's width at 50%
    const thumbOffset = 12; // Half the thumb width
    const trackWidth = inputRect.width;
    const pixelPosition = (percent / 100) * trackWidth;

    // Adjust position to keep the bubble centered above the thumb
    let leftPosition = pixelPosition + inputRect.left - containerRect.left;
    
    // Correct for the ends to prevent bubble overlap
    // The bubble's total width is accounted for by the 50% translateX in CSS,
    // so we just need to constrain the thumb's center point.
    
    // Constraint adjustment (optional, but makes it look cleaner)
    const bubbleWidthApprox = 40; // Approx width of the bubble element
    const minLeft = thumbOffset;
    const maxLeft = trackWidth - thumbOffset;

    // Apply boundary checks
    leftPosition = Math.min(Math.max(leftPosition, minLeft), maxLeft);
    
    // Apply position to the bubble (using 'left' and CSS translate to center)
    valueBubble.style.left = `${leftPosition}px`;
    
    // Ensure bubble visibility on load
    valueBubble.style.opacity = '1';
    
    // Hide bubble slightly after interaction ends
    clearTimeout(rangeInput.timeout);
    rangeInput.timeout = setTimeout(() => {
        valueBubble.style.opacity = '0';
    }, 1000);
}

// --- EVENT LISTENERS ---

// Use 'input' event for real-time updates as the slider is dragged
rangeInput.addEventListener('input', updateSlider);

// Use 'change' event for a final update when the user releases the slider
rangeInput.addEventListener('change', updateSlider);

// Use 'mouseenter' and 'mouseleave' to control bubble visibility on desktop
rangeContainer.addEventListener('mouseenter', () => valueBubble.style.opacity = '1');
rangeContainer.addEventListener('mouseleave', () => valueBubble.style.opacity = '0');

// Call updateSlider once on page load to set the initial state
document.addEventListener('DOMContentLoaded', () => {
    updateSlider();
    // Hide the bubble after initial load
    setTimeout(() => {
        valueBubble.style.opacity = '0';
    }, 500);
});