document.addEventListener('DOMContentLoaded', () => {
    // Reveal animation for all pages
    const containers = document.querySelectorAll('.container');
    containers.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            el.style.transition = 'all 1s ease-out';
        }, 200 * index);
    });

    // Hover effect for luxury buttons
    const buttons = document.querySelectorAll('.luxury-btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => btn.style.letterSpacing = '4px');
        btn.addEventListener('mouseleave', () => btn.style.letterSpacing = '2px');
    });
});

// Used for calculating the 10% agent fee
function calculateTotal(base) {
    return base + (base * 0.10);
}