document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.gh-burger');
    const closeBtn = document.querySelector('.mobile-menu-close');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const body = document.body;

    function toggleMenu() {
        overlay.classList.toggle('is-open');
        body.classList.toggle('no-scroll');
    }

    if (burger) {
        burger.addEventListener('click', toggleMenu);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', toggleMenu);
    }

    // Close menu when clicking outside content
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                toggleMenu();
            }
        });
    }
});
