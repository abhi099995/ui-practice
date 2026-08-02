/**
 * UI Components Practice - Main JavaScript
 * This file handles component navigation and interactions
 */

// Show/hide component sections
function showComponent(componentId, clickedBtn) {
    // Hide all sections
    const sections = document.querySelectorAll('.component-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all nav buttons
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected section
    const selectedSection = document.getElementById(componentId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Add active class to clicked button
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (name && email && message) {
                // Show success alert
                alert(`Thank you, ${name}! Your message has been received.`);
                form.reset();
            } else {
                alert('Please fill in all fields');
            }
        });
    }

    // Add click handlers to all buttons for demo
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        if (!button.classList.contains('nav-btn')) {
            button.addEventListener('click', function(e) {
                if (!this.disabled && !this.closest('form')) {
                    console.log('Button clicked:', this.textContent);
                    // Add a visual feedback
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 150);
                }
            });
        }
    });

    console.log('✅ UI Components Practice loaded successfully!');
    console.log('Try clicking different buttons in the navigation to explore components.');
});
