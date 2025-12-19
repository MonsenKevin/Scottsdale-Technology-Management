document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('mainHeader');
    const scrollThreshold = 100; // Number of pixels to scroll before the background changes

    window.addEventListener('scroll', () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
