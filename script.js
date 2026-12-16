const langBtn = document.getElementById('lang-btn');
let currentLang = 'bg';

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'bg' ? 'tr' : 'bg';
    langBtn.textContent = currentLang === 'bg' ? 'TR' : 'BG';

    document.querySelectorAll('[data-bg]').forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });
});