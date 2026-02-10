document.addEventListener('DOMContentLoaded', () => {
    const langToggleBtn = document.getElementById('lang-toggle');
    const translatableElements = document.querySelectorAll('[data-ja]');
    let currentLang = 'ja';

    langToggleBtn.addEventListener('click', () => {
        // Toggle language state
        currentLang = currentLang === 'ja' ? 'en' : 'ja';
        
        // Update HTML lang attribute
        document.documentElement.lang = currentLang;

        // Update text content with animation
        translatableElements.forEach(el => {
            // Add fade-out effect or just smooth transition class
            el.classList.add('fade-in');
            
            // Wait a tiny bit for the animation to start? 
            // Actually, just changing text and adding animation class triggers it if set up right.
            // Let's remove the class after animation ends to allow re-triggering.
            
            setTimeout(() => {
                if (currentLang === 'ja') {
                    el.textContent = el.getAttribute('data-ja');
                } else {
                    el.textContent = el.getAttribute('data-en');
                }
            }, 50); // Small delay to allow 'fade-in' class removal to register if done differently, 
                    // but here we just want to trigger the visual change.
            
            // Reset animation
            el.classList.remove('fade-in');
            void el.offsetWidth; // Trigger reflow
            el.classList.add('fade-in');
        });
    });
});
