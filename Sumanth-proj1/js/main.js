/* =========================================
   MAIN.JS: Global Interactions & Form Validation
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Dark/Light Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    // Check localStorage for saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeIcon) return;
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun'; // Show sun icon to switch to light
        } else {
            themeIcon.className = 'fa-solid fa-moon'; // Show moon icon to switch to dark
        }
    }

    // --- Mobile Menu (Hamburger) ---
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenu = document.getElementById('close-menu');
    const menuOverlay = document.getElementById('menu-overlay');

    function openMenu() {
        mobileMenu.classList.add('active');
        menuOverlay.classList.add('active');
    }

    function closeMenuFn() {
        mobileMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
    }

    if (hamburger && mobileMenu && closeMenu && menuOverlay) {
        hamburger.addEventListener('click', openMenu);
        closeMenu.addEventListener('click', closeMenuFn);
        menuOverlay.addEventListener('click', closeMenuFn);
    }

    // --- Form Validation (Contact Page) ---
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            const fgName = document.getElementById('fg-name');
            const fgEmail = document.getElementById('fg-email');
            const fgMessage = document.getElementById('fg-message');

            // Reset errors
            fgName.classList.remove('error');
            fgEmail.classList.remove('error');
            fgMessage.classList.remove('error');

            if (!nameInput.value.trim()) {
                fgName.classList.add('error');
                isValid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                fgEmail.classList.add('error');
                isValid = false;
            }

            if (!messageInput.value.trim()) {
                fgMessage.classList.add('error');
                isValid = false;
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

});
