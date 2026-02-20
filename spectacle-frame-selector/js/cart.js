/* ══════════════════════════════════════════════
   CART.JS — Cart System (localStorage-based)
   ══════════════════════════════════════════════ */

const Cart = (() => {
    const STORAGE_KEY = 'specframe_cart';

    /** Get cart array from localStorage */
    function getCart() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    }

    /** Save cart array to localStorage */
    function saveCart(cart) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        _emitUpdate();
    }

    /** Add item to cart (or increment quantity) */
    function addToCart(frameId) {
        const cart = getCart();
        const existing = cart.find(item => item.id === frameId);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id: frameId, qty: 1 });
        }
        saveCart(cart);
        Toast.show('Added to cart!', 'success');
    }

    /** Remove item from cart entirely */
    function removeFromCart(frameId) {
        let cart = getCart();
        cart = cart.filter(item => item.id !== frameId);
        saveCart(cart);
        Toast.show('Removed from cart', 'info');
    }

    /** Update quantity; removes if qty <= 0 */
    function updateQuantity(frameId, qty) {
        let cart = getCart();
        if (qty <= 0) {
            cart = cart.filter(item => item.id !== frameId);
        } else {
            const existing = cart.find(item => item.id === frameId);
            if (existing) existing.qty = qty;
        }
        saveCart(cart);
    }

    /** Clear entire cart */
    function clearCart() {
        localStorage.removeItem(STORAGE_KEY);
        _emitUpdate();
    }

    /** Get total item count */
    function getCount() {
        return getCart().reduce((sum, item) => sum + item.qty, 0);
    }

    /** Get total price */
    function getTotal() {
        const cart = getCart();
        return cart.reduce((sum, item) => {
            const frame = frames.find(f => f.id === item.id);
            return sum + (frame ? frame.price * item.qty : 0);
        }, 0);
    }

    /** Emit custom event for UI updates */
    function _emitUpdate() {
        document.dispatchEvent(new CustomEvent('cart:updated'));
    }

    /** Render cart drawer contents */
    function renderDrawer() {
        const cart = getCart();
        const body = document.getElementById('cartBody');
        const empty = document.getElementById('cartEmpty');
        const footer = document.getElementById('cartFooter');
        const totalEl = document.getElementById('cartTotal');
        const badge = document.getElementById('cartBadge');

        // Update badge
        const count = getCount();
        badge.textContent = count;
        badge.setAttribute('data-count', count);
        if (count > 0) badge.classList.add('bump');
        setTimeout(() => badge.classList.remove('bump'), 300);

        if (cart.length === 0) {
            body.classList.add('hidden');
            empty.classList.remove('hidden');
            footer.style.display = 'none';
            return;
        }

        body.classList.remove('hidden');
        empty.classList.add('hidden');
        footer.style.display = '';

        body.innerHTML = cart.map(item => {
            const frame = frames.find(f => f.id === item.id);
            if (!frame) return '';
            return `
        <div class="cart-item" data-cart-id="${frame.id}">
          <div class="cart-item__image">
            <img src="${frame.image}" alt="${frame.name}" />
          </div>
          <div class="cart-item__info">
            <div class="cart-item__name">${frame.name}</div>
            <div class="cart-item__price">₹${(frame.price * item.qty).toLocaleString('en-IN')}</div>
            <div class="cart-item__qty">
              <button class="qty-btn" data-action="dec" data-id="${frame.id}">−</button>
              <span class="qty-value">${item.qty}</span>
              <button class="qty-btn" data-action="inc" data-id="${frame.id}">+</button>
            </div>
          </div>
          <button class="cart-item__remove" data-action="remove" data-id="${frame.id}" aria-label="Remove">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      `;
        }).join('');

        totalEl.textContent = `₹${getTotal().toLocaleString('en-IN')}`;
    }

    /** Open cart drawer */
    function openDrawer() {
        renderDrawer();
        document.getElementById('cartDrawer').classList.add('open');
        document.getElementById('cartOverlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    /** Close cart drawer */
    function closeDrawer() {
        document.getElementById('cartDrawer').classList.remove('open');
        document.getElementById('cartOverlay').classList.remove('active');
        document.body.style.overflow = '';
    }

    /** Initialize cart events */
    function init() {
        // Open/close drawer
        document.getElementById('cartHeaderBtn').addEventListener('click', openDrawer);
        document.getElementById('cartClose').addEventListener('click', closeDrawer);
        document.getElementById('cartOverlay').addEventListener('click', closeDrawer);

        // Cart item actions (event delegation)
        document.getElementById('cartBody').addEventListener('click', (e) => {
            const btn = e.target.closest('[data-action]');
            if (!btn) return;
            const id = parseInt(btn.dataset.id);
            const action = btn.dataset.action;

            if (action === 'remove') {
                removeFromCart(id);
            } else if (action === 'inc') {
                const cart = getCart();
                const item = cart.find(i => i.id === id);
                if (item) updateQuantity(id, item.qty + 1);
            } else if (action === 'dec') {
                const cart = getCart();
                const item = cart.find(i => i.id === id);
                if (item) updateQuantity(id, item.qty - 1);
            }
            renderDrawer();
        });

        // Checkout button
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            if (getCount() === 0) return;
            Toast.show('Checkout feature coming soon!', 'info');
        });

        // Listen for updates
        document.addEventListener('cart:updated', renderDrawer);

        // Initial render
        renderDrawer();
    }

    return { getCart, addToCart, removeFromCart, updateQuantity, clearCart, getCount, getTotal, openDrawer, closeDrawer, init, renderDrawer };
})();
