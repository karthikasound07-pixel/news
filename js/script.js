document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            // Toggle icon between bars and times
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            let currentTheme = body.getAttribute('data-theme');
            let newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (!icon) return;
        if (theme === 'dark') {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    }

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');

            // Simple validation
            if (name.value.trim() === '') {
                showError('name-error');
                isValid = false;
            } else {
                hideError('name-error');
            }

            if (!validateEmail(email.value)) {
                showError('email-error');
                isValid = false;
            } else {
                hideError('email-error');
            }

            if (message.value.trim() === '') {
                showError('message-error');
                isValid = false;
            } else {
                hideError('message-error');
            }

            if (isValid) {
                document.getElementById('form-success').style.display = 'block';
                contactForm.reset();
                setTimeout(() => {
                    document.getElementById('form-success').style.display = 'none';
                }, 5000);
            }
        });
    }

    function showError(id) {
        const el = document.getElementById(id);
        if (el) el.style.display = 'block';
    }

    function hideError(id) {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // --- Category Page Logic (Dynamic Title) ---
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('cat');
    const categoryTitle = document.getElementById('category-title');

    if (cat && categoryTitle) {
        categoryTitle.textContent = cat.charAt(0).toUpperCase() + cat.slice(1) + ' News';
        document.title = categoryTitle.textContent + ' | NewsFlash';
    }
});
