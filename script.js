// Smart scroll with section detection
const sections = document.querySelectorAll('section, footer');
let currentSection = 0;
let isScrolling = false;

// Detect which section is in view
function updateCurrentSection() {
    const scrollPosition = window.scrollY + window.innerHeight / 2;
    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = index;
        }
    });
}

// Check if user has scrolled to the bottom of current section
function isAtBottomOfSection() {
    const currentSectionElement = sections[currentSection];
    const sectionBottom = currentSectionElement.offsetTop + currentSectionElement.offsetHeight;
    const scrollBottom = window.scrollY + window.innerHeight;
    
    // Allow scrolling to next section if within 150px of bottom
    return scrollBottom >= sectionBottom - 150;
}

// Check if user has scrolled to the top of current section
function isAtTopOfSection() {
    const currentSectionElement = sections[currentSection];
    const sectionTop = currentSectionElement.offsetTop;
    const scrollTop = window.scrollY;
    
    // For scrolling up, require to be very close to top (within 50px)
    return scrollTop <= sectionTop + 50;
}

// Scroll to specific section
function scrollToSection(sectionIndex) {
    if (sectionIndex < 0 || sectionIndex >= sections.length || isScrolling) {
        return;
    }

    isScrolling = true;
    const targetSection = sections[sectionIndex];
    
    targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

    currentSection = sectionIndex;

    // Unlock scroll after animation completes
    setTimeout(() => {
        isScrolling = false;
    }, 800);
}

// Wheel event handler
document.addEventListener('wheel', (e) => {
    if (isScrolling) return;
    
    e.preventDefault();

    if (e.deltaY > 0) {
        // Scroll down - only if at bottom of current section
        if (isAtBottomOfSection()) {
            scrollToSection(currentSection + 1);
        }
    } else {
        // Scroll up - only if at top of current section
        if (isAtTopOfSection()) {
            scrollToSection(currentSection - 1);
        }
    }
}, { passive: false });

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        if (isAtBottomOfSection()) {
            scrollToSection(currentSection + 1);
        }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (isAtTopOfSection()) {
            scrollToSection(currentSection - 1);
        }
    }
});

// Update current section on scroll
window.addEventListener('scroll', updateCurrentSection);

// Initial update
updateCurrentSection();
