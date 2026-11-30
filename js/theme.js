// Theme toggle. The head script already resolved data-theme before paint, so this
// only records the choice and keeps the button, its label and meta color honest.
document.addEventListener('DOMContentLoaded', function () {
    const button = document.getElementById('theme-toggle');
    if (!button) return;

    const color = document.getElementById('theme-color');
    const strings = () => window.I18N?.[document.documentElement.lang] ?? window.I18N?.es;

    // The glyph and label both name the theme a click will switch to, so a
    // pressed state would only repeat what the label already says.
    function sync() {
        const dark = document.documentElement.dataset.theme === 'dark';
        const t = strings();
        button.textContent = dark ? '☀' : '☾';
        button.setAttribute('aria-label', dark ? t.themeLight : t.themeDark);
        button.title = button.getAttribute('aria-label');
        if (color) color.content = dark ? '#000000' : '#ffffff';
    }

    button.addEventListener('click', function () {
        const dark = document.documentElement.dataset.theme !== 'dark';
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
        sync();
    });

    sync();

    // i18n runs on DOMContentLoaded too; re-label after it has swapped the strings.
    document.addEventListener('langchange', sync);

    // With no saved choice, follow the system when it changes mid-visit.
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        let saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) {}
        if (saved) return;
        document.documentElement.dataset.theme = e.matches ? 'dark' : 'light';
        sync();
    });
});
