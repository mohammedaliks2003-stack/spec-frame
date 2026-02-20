/* ══════════════════════════════════════════════
   WISHLIST.JS — Wishlist System (localStorage)
   ══════════════════════════════════════════════ */

const Wishlist = (() => {
    const STORAGE_KEY = 'specframe_wishlist';

    /** Get wishlist array of frame IDs */
    function getWishlist() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    }

    /** Save wishlist to localStorage */
    function saveWishlist(list) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        _emitUpdate();
    }

    /** Check if a frame is wishlisted */
    function isWishlisted(frameId) {
        return getWishlist().includes(frameId);
    }

    /** Toggle a frame in/out of wishlist */
    function toggle(frameId) {
        let list = getWishlist();
        if (list.includes(frameId)) {
            list = list.filter(id => id !== frameId);
            Toast.show('Removed from wishlist', 'info');
        } else {
            list.push(frameId);
            Toast.show('Added to wishlist ♥', 'success');
        }
        saveWishlist(list);
        return list.includes(frameId);
    }

    /** Get total count */
    function getCount() {
        return getWishlist().length;
    }

    /** Update badge count in header */
    function updateBadge() {
        const badge = document.getElementById('wishlistBadge');
        const count = getCount();
        badge.textContent = count;
        badge.setAttribute('data-count', count);
        if (count > 0) badge.classList.add('bump');
        setTimeout(() => badge.classList.remove('bump'), 300);
    }

    /** Update all heart icons on visible cards */
    function updateAllHearts() {
        const list = getWishlist();
        document.querySelectorAll('.frame-card__wishlist').forEach(btn => {
            const id = parseInt(btn.dataset.id);
            if (list.includes(id)) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        updateBadge();
    }

    /** Emit custom event */
    function _emitUpdate() {
        document.dispatchEvent(new CustomEvent('wishlist:updated'));
    }

    /** Initialize */
    function init() {
        document.addEventListener('wishlist:updated', () => {
            updateAllHearts();
        });

        // Wishlist header button click — show wishlisted items only
        document.getElementById('wishlistHeaderBtn').addEventListener('click', () => {
            const list = getWishlist();
            if (list.length === 0) {
                Toast.show('Your wishlist is empty', 'info');
                return;
            }
            const wishlisted = frames.filter(f => list.includes(f.id));
            App.renderFrames(wishlisted);
            document.getElementById('resultsCount').textContent = `Showing ${wishlisted.length} wishlisted frame${wishlisted.length > 1 ? 's' : ''}`;
        });

        // Initial badge render
        updateBadge();
    }

    return { getWishlist, isWishlisted, toggle, getCount, updateBadge, updateAllHearts, init };
})();
