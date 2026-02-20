/* ══════════════════════════════════════════════
   APP.JS — Main Application Entry Point
   ══════════════════════════════════════════════ */

/** Toast notification system */
const Toast = (() => {
    const icons = {
        success: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        error: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        info: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };

    function show(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
        container.appendChild(toast);

        // Auto-remove after 3 seconds
        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    return { show };
})();


/** Main App module */
const App = (() => {
    /** Generate product image placeholder with SVG */
    function _generatePlaceholder(frame) {
        // Create a unique color based on frame properties
        const colors = {
            'Black': '#1a1a2e', 'Gold': '#d4a574', 'Matte Black': '#2d2d3f',
            'Rose Gold': '#e8a0bf', 'Silver': '#a8b4c2', 'Walnut': '#7a5c43',
            'Gunmetal': '#5a6672', 'Tortoise': '#a0714f', 'Navy Blue': '#2a3d66',
            'Crystal': '#c8d6e5', 'Burgundy': '#6b2d3e', 'Havana': '#8b6843',
            'Charcoal': '#3d3d4f', 'Natural Bamboo': '#c4a96a', 'Forest Green': '#2d5a3d',
            'Rose': '#d4899e'
        };

        const bgColor = colors[frame.color] || '#4a5568';

        // Shape outlines in SVG path data
        const shapePaths = {
            rectangle: 'M30,42 C30,38 34,35 40,35 L85,35 C91,35 95,38 95,42 L95,58 C95,62 91,65 85,65 L40,65 C34,65 30,62 30,58 Z M105,42 C105,38 109,35 115,35 L160,35 C166,35 170,38 170,42 L170,58 C170,62 166,65 160,65 L115,65 C109,65 105,62 105,58 Z M95,50 L105,50',
            round: 'M35,50 A20,20 0 1,1 75,50 A20,20 0 1,1 35,50 Z M125,50 A20,20 0 1,1 165,50 A20,20 0 1,1 125,50 Z M75,50 L125,50',
            'cat-eye': 'M30,55 C30,42 38,32 55,32 L68,35 C78,38 82,44 82,50 C82,58 76,65 65,65 L45,65 C35,65 30,60 30,55 Z M118,55 C118,42 126,32 143,32 L156,35 C166,38 170,44 170,50 C170,58 164,65 153,65 L133,65 C123,65 118,60 118,55 Z M82,48 L118,48',
            aviator: 'M30,40 C30,35 35,30 45,30 L75,30 C85,30 90,35 88,45 L85,60 C83,68 75,72 65,72 L45,72 C35,72 28,65 30,55 Z M110,40 C110,35 115,30 125,30 L155,30 C165,30 170,35 168,45 L165,60 C163,68 155,72 145,72 L125,72 C115,72 108,65 110,55 Z M88,42 L110,42',
            wayfarer: 'M28,38 L82,38 L80,65 C79,68 75,70 70,70 L38,70 C33,70 29,68 28,65 Z M118,38 L172,38 L170,65 C169,68 165,70 160,70 L128,70 C123,70 119,68 118,65 Z M82,48 L118,48',
            oval: 'M30,50 C30,35 40,28 55,28 C70,28 80,35 80,50 C80,65 70,72 55,72 C40,72 30,65 30,50 Z M120,50 C120,35 130,28 145,28 C160,28 170,35 170,50 C170,65 160,72 145,72 C130,72 120,65 120,50 Z M80,50 L120,50',
            rimless: 'M35,45 L78,45 L75,58 L38,58 Z M122,45 L165,58 L162,58 L122,58 Z M78,50 L122,50 M35,50 L20,42 M165,50 L180,42',
            square: 'M30,32 L82,32 L82,68 L30,68 Z M118,32 L170,32 L170,68 L118,68 Z M82,50 L118,50'
        };

        const path = shapePaths[frame.shape] || shapePaths.rectangle;

        return `data:image/svg+xml,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" width="400" height="200">
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${bgColor}"/>
            <stop offset="100%" style="stop-color:${_lighten(bgColor, 25)}"/>
          </linearGradient>
        </defs>
        <rect width="200" height="100" fill="url(#bg)" rx="8"/>
        <path d="${path}" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="100" y="92" text-anchor="middle" fill="rgba(255,255,255,0.5)" font-family="sans-serif" font-size="7">${frame.shape.toUpperCase()}</text>
      </svg>
    `)}`;
    }

    /** Lighten a hex color */
    function _lighten(hex, percent) {
        const num = parseInt(hex.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, (num >> 16) + amt);
        const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
        const B = Math.min(255, (num & 0x0000FF) + amt);
        return `#${(1 << 24 | R << 16 | G << 8 | B).toString(16).slice(1)}`;
    }

    /** Render star rating HTML */
    function _renderStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.25;
        let html = '';
        for (let i = 0; i < 5; i++) {
            if (i < full) html += '★';
            else if (i === full && half) html += '★';
            else html += '☆';
        }
        return html;
    }

    /** Render frame cards into the grid */
    function renderFrames(data) {
        const container = document.getElementById('frameContainer');
        const empty = document.getElementById('emptyState');

        if (data.length === 0) {
            container.innerHTML = '';
            container.classList.add('hidden');
            empty.classList.remove('hidden');
            return;
        }

        container.classList.remove('hidden');
        empty.classList.add('hidden');

        container.innerHTML = data.map((frame, i) => {
            const isWished = Wishlist.isWishlisted(frame.id);
            const imgSrc = frame.image || _generatePlaceholder(frame);

            return `
        <div class="frame-card" data-id="${frame.id}" style="animation-delay: ${i * 0.05}s">
          <div class="frame-card__image">
            <img src="${imgSrc}" alt="${frame.name}" loading="lazy" />
            <button class="frame-card__wishlist ${isWished ? 'active' : ''}" data-id="${frame.id}" data-action="wishlist" aria-label="Toggle wishlist">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <div class="frame-card__tags">
              <span class="tag">${frame.shape}</span>
            </div>
          </div>
          <div class="frame-card__body">
            <div class="frame-card__brand">${frame.brand}</div>
            <h3 class="frame-card__name">${frame.name}</h3>
            <div class="frame-card__rating">
              <span class="stars">${_renderStars(frame.rating)}</span>
              <span class="rating-value">${frame.rating.toFixed(1)}</span>
            </div>
          </div>
          <div class="frame-card__footer">
            <span class="frame-card__price">₹${frame.price.toLocaleString('en-IN')}</span>
            <button class="frame-card__cart-btn" data-id="${frame.id}" data-action="add-to-cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              Add
            </button>
          </div>
        </div>
      `;
        }).join('');

        // Update results count
        document.getElementById('resultsCount').textContent =
            `Showing ${data.length} frame${data.length !== 1 ? 's' : ''}`;
    }

    /** Initialize entire application */
    function init() {
        // Assign placeholder images to frames that have none
        frames.forEach(frame => {
            if (!frame.image) {
                frame.image = _generatePlaceholder(frame);
            }
        });

        // Initialize all modules
        Cart.init();
        Wishlist.init();
        Modal.init();
        Filter.init();
        Recommendation.init();

        // Render all frames initially
        renderFrames(frames);

        // Event delegation on frame container
        document.getElementById('frameContainer').addEventListener('click', (e) => {
            // Wishlist toggle
            const wishBtn = e.target.closest('[data-action="wishlist"]');
            if (wishBtn) {
                e.stopPropagation();
                const id = parseInt(wishBtn.dataset.id);
                Wishlist.toggle(id);
                Wishlist.updateAllHearts();
                return;
            }

            // Add to cart
            const cartBtn = e.target.closest('[data-action="add-to-cart"]');
            if (cartBtn) {
                e.stopPropagation();
                const id = parseInt(cartBtn.dataset.id);
                Cart.addToCart(id);

                // Brief visual feedback
                cartBtn.classList.add('added');
                cartBtn.innerHTML = '✓ Added';
                setTimeout(() => {
                    cartBtn.classList.remove('added');
                    cartBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg> Add`;
                }, 1200);
                return;
            }

            // Open modal on card click
            const card = e.target.closest('.frame-card');
            if (card) {
                const id = parseInt(card.dataset.id);
                Modal.open(id);
            }
        });

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        const savedTheme = localStorage.getItem('specframe_theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);

        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('specframe_theme', next);
        });

        // Mobile filter toggle
        const mobileBtn = document.getElementById('mobileMenuBtn');
        const filterPanel = document.getElementById('filterPanel');
        const filterOverlay = document.getElementById('filterOverlay');

        mobileBtn.addEventListener('click', () => {
            filterPanel.classList.toggle('open');
            filterOverlay.classList.toggle('active');
        });

        filterOverlay.addEventListener('click', () => {
            filterPanel.classList.remove('open');
            filterOverlay.classList.remove('active');
        });

        // Hide loader
        setTimeout(() => {
            document.getElementById('loader').classList.add('done');
        }, 600);
    }

    // Boot the app
    document.addEventListener('DOMContentLoaded', init);

    return { renderFrames, init };
})();
