let lastscroll = 0;

// Added scroll aware navbar
window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            const currentScroll = window.scrollY;

            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            if (currentScroll > lastscroll && currentScroll > 80) {
                navbar.classList.add('hide-nav');
            } else {
                navbar.classList.remove('hide-nav');
            }

            lastscroll = currentScroll;
        });

// Repeat the four profiles visually, keeping a single accessible list.
const profiles = document.querySelector('.profiles');
for (const item of Array.from(profiles.children)) {
    const copy = item.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    profiles.append(copy);
}

const playback = document.querySelector('.pause-profiles');
playback.addEventListener('click', () => {
    const paused = profiles.classList.toggle('paused');
    playback.textContent = paused ? 'Resume' : 'Pause';
});

document.querySelectorAll('.faq-question').forEach(button => {
    button.querySelector('.faq-icon').setAttribute('aria-hidden', 'true');
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
        const expanded = button.parentElement.classList.toggle('active');
        button.setAttribute('aria-expanded', expanded);
    });
});

        // Dark mode toggle functionality with View Transitions
        const themeToggle = document.getElementById('theme-toggle');
        const htmlElement = document.documentElement;

        // Check for saved theme preference or default to dark mode
        const currentTheme = localStorage.getItem('theme') || 'dark';
        htmlElement.setAttribute('data-theme', currentTheme);
        // keep a matching class name for some transition selectors
        if (currentTheme === 'dark') htmlElement.classList.add('dark');

        const applyTheme = (newTheme) => {
            htmlElement.setAttribute('data-theme', newTheme);
            if (newTheme === 'dark') htmlElement.classList.add('dark'); else htmlElement.classList.remove('dark');
            localStorage.setItem('theme', newTheme);
        };

        themeToggle.addEventListener('click', () => {
            const cur = htmlElement.getAttribute('data-theme');
            const newTheme = cur === 'light' ? 'dark' : 'light';

            if (document.startViewTransition) {
                document.startViewTransition(() => applyTheme(newTheme));
            } else {
                applyTheme(newTheme);
            }
        });
