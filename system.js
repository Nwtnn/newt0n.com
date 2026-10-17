/**
 * Newton Tiwari - Portfolio Core Scripts
 * Unified Cyber-Console Interaction Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initActiveNav();
    initMobileDrawer();
    initClipboardCopy();
    initProjectFilters();
});

// Highlight the current page in navigation
function initActiveNav() {
    let path = window.location.pathname.split('/').pop().toLowerCase();
    if (!path || path === '' || path === 'index.html') {
        path = 'index.html';
    }

    const navLinks = document.querySelectorAll('#top-nav a, #mobile-drawer nav a');
    navLinks.forEach(link => {
        const href = (link.getAttribute('href') || '').toLowerCase();
        const baseHref = href.split('/').pop();
        
        const isHome = (path === 'index.html' || path === '') && (baseHref === 'index.html' || baseHref === '/' || baseHref === '');
        const isMatch = baseHref === path || baseHref.replace('.html', '') === path.replace('.html', '');

        if (isHome || isMatch) {
            link.classList.add('active-nav-link');
            link.classList.add('text-primary-neon');
            link.classList.remove('text-zinc-400');
        }
    });
}

// Mobile drawer slide-in navigation
function initMobileDrawer() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-overlay');
    const closeBtn = document.getElementById('mobile-drawer-close');

    if (!menuBtn || !drawer || !overlay) return;

    const openDrawer = () => {
        drawer.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    menuBtn.addEventListener('click', openDrawer);
    overlay.addEventListener('click', closeDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeDrawer);
    });
}

// 1-Click Copy-to-clipboard helper (e.g., for email)
function initClipboardCopy() {
    const copyBtns = document.querySelectorAll('[data-copy]');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;

            try {
                await navigator.clipboard.writeText(textToCopy);
                const originalHtml = btn.innerHTML;
                btn.innerHTML = `<span class="material-symbols-outlined text-sm text-primary-neon">check</span> COPIED!`;
                btn.classList.add('border-primary-neon', 'text-primary-neon');
                
                setTimeout(() => {
                    btn.innerHTML = originalHtml;
                    btn.classList.remove('border-primary-neon', 'text-primary-neon');
                }, 2000);
            } catch (err) {
                console.warn('Clipboard write failed, fallback prompt:', err);
                prompt('Copy to clipboard:', textToCopy);
            }
        });
    });
}

// Project filtering functionality on projects.html
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('[data-filter]');
    const projectCards = document.querySelectorAll('[data-category]');

    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');

            // Update active button state
            filterBtns.forEach(b => {
                b.classList.remove('bg-primary-neon/15', 'text-primary-neon', 'border-primary-neon/40', 'font-bold');
                b.classList.add('text-on-surface-variant', 'border-white/10');
            });
            btn.classList.add('bg-primary-neon/15', 'text-primary-neon', 'border-primary-neon/40', 'font-bold');
            btn.classList.remove('text-on-surface-variant', 'border-white/10');

            // Filter cards with smooth animation
            projectCards.forEach(card => {
                const categories = (card.getAttribute('data-category') || '').split(' ');
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = '';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 20);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(8px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });
}
