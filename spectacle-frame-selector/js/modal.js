/* ══════════════════════════════════════════════
   MODAL.JS — Frame Detail Modal
   ══════════════════════════════════════════════ */

const Modal = (() => {
    let currentFrameId = null;

    /** Open modal with frame details */
    function open(frameId) {
        const frame = frames.find(f => f.id === frameId);
        if (!frame) return;

        currentFrameId = frameId;

        // Populate modal content
        document.getElementById('modalImage').src = frame.image;
        document.getElementById('modalImage').alt = frame.name;
        document.getElementById('modalBrand').textContent = frame.brand;
        document.getElementById('modalName').textContent = frame.name;
        document.getElementById('modalPrice').textContent = `₹${frame.price.toLocaleString('en-IN')}`;
        document.getElementById('modalDesc').textContent = frame.description;
        document.getElementById('modalShape').textContent = frame.shape;
        document.getElementById('modalMaterial').textContent = frame.material;
        document.getElementById('modalGender').textContent = frame.gender;
        document.getElementById('modalColor').textContent = frame.color;
        document.getElementById('modalFaceShape').textContent = frame.faceShape.join(', ');

        // Rating stars
        const ratingHTML = _renderStars(frame.rating) +
            `<span class="rating-value">${frame.rating.toFixed(1)}</span>`;
        document.getElementById('modalRating').innerHTML = ratingHTML;

        // Update wishlist button state
        const wishBtn = document.getElementById('modalWishlistBtn');
        if (Wishlist.isWishlisted(frameId)) {
            wishBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> Wishlisted`;
            wishBtn.style.color = 'var(--accent)';
        } else {
            wishBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> Wishlist`;
            wishBtn.style.color = '';
        }

        // Show overlay
        document.getElementById('modalOverlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    /** Close modal */
    function close() {
        document.getElementById('modalOverlay').classList.remove('active');
        document.body.style.overflow = '';
        currentFrameId = null;
    }

    /** Render star rating */
    function _renderStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.25;
        let html = '<span class="stars">';
        for (let i = 0; i < 5; i++) {
            if (i < full) {
                html += '★';
            } else if (i === full && half) {
                html += '★'; // simplified — full star for half
            } else {
                html += '☆';
            }
        }
        html += '</span>';
        return html;
    }

    /** Get current frame ID */
    function getCurrentId() {
        return currentFrameId;
    }

    /** Initialize modal events */
    function init() {
        // Close button
        document.getElementById('modalClose').addEventListener('click', close);

        // Overlay click
        document.getElementById('modalOverlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) close();
        });

        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && currentFrameId !== null) close();
        });

        // Add to cart from modal
        document.getElementById('modalCartBtn').addEventListener('click', () => {
            if (currentFrameId) {
                Cart.addToCart(currentFrameId);
                // Brief visual feedback
                const btn = document.getElementById('modalCartBtn');
                btn.textContent = '✓ Added!';
                btn.style.background = 'var(--success)';
                setTimeout(() => {
                    btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg> Add to Cart`;
                    btn.style.background = '';
                }, 1200);
            }
        });

        // Toggle wishlist from modal
        document.getElementById('modalWishlistBtn').addEventListener('click', () => {
            if (currentFrameId) {
                Wishlist.toggle(currentFrameId);
                // Re-render modal wishlist button
                open(currentFrameId);
            }
        });
    }

    return { open, close, getCurrentId, init };
})();
