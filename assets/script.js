// Tab navigation logic
const tabButtons = document.querySelectorAll('.tab-btn');
const tabSections = document.querySelectorAll('.tab-section');

tabButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active from all buttons
        tabButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        // Hide all sections
        tabSections.forEach(sec => sec.style.display = 'none');
        // Show selected section
        const tabId = this.getAttribute('data-tab');
        document.getElementById(tabId).style.display = '';
    });
});

// Contact form logic
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for reaching out! I will get back to you soon.');
    this.reset();
});
