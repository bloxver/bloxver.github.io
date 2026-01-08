// script.js
// Optional: Add some interactivity if desired, e.g., close modal on background click
document.querySelector('.login-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        // this.style.display = 'none'; // Uncomment to allow closing
    }
});

// Prevent login form submission (demo only)
document.querySelector('.login-btn').addEventListener('click', function(e) {
    e.preventDefault();
    alert('This is a static recreation - login not functional.');
});