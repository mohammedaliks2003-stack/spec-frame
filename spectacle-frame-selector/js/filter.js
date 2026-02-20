/* ══════════════════════════════════════════════
   FILTER.JS — Filtering & Sorting System
   ══════════════════════════════════════════════ */

const Filter = (() => {
    // Active filter state
    const state = {
        faceShape: null,
        gender: null,
        material: null,
        maxPrice: 10000,
        sort: 'default'
    };

    /** Debounce utility */
    function debounce(fn, ms) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), ms);
        };
    }

    /** Apply all active filters and sort, then render */
    function applyFilters() {
        let result = [...frames];

        // Face shape filter
        if (state.faceShape) {
            result = result.filter(f => f.faceShape.includes(state.faceShape));
        }

        // Gender filter
        if (state.gender) {
            result = result.filter(f => f.gender === state.gender || f.gender === 'unisex');
        }

        // Material filter
        if (state.material) {
            result = result.filter(f => f.material === state.material);
        }

        // Price filter
        result = result.filter(f => f.price <= state.maxPrice);

        // Sorting
        switch (state.sort) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        App.renderFrames(result);

        // Update results count
        const countEl = document.getElementById('resultsCount');
        countEl.textContent = `Showing ${result.length} frame${result.length !== 1 ? 's' : ''}`;

        // Show/hide empty state
        const empty = document.getElementById('emptyState');
        const container = document.getElementById('frameContainer');
        if (result.length === 0) {
            container.classList.add('hidden');
            empty.classList.remove('hidden');
        } else {
            container.classList.remove('hidden');
            empty.classList.add('hidden');
        }
    }

    /** Setup chip toggle behavior for a filter group */
    function _setupChips(containerId, stateKey, dataAttr) {
        const container = document.getElementById(containerId);
        container.addEventListener('click', (e) => {
            const chip = e.target.closest('.chip');
            if (!chip) return;

            const value = chip.dataset[dataAttr];

            // Toggle: deselect if already active
            if (state[stateKey] === value) {
                state[stateKey] = null;
                chip.classList.remove('active');
            } else {
                // Deselect siblings
                container.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                state[stateKey] = value;
            }

            applyFilters();

            // Show recommendation hint for face shape
            if (stateKey === 'faceShape') {
                Recommendation.showHint(state.faceShape);
            }
        });
    }

    /** Clear all filters */
    function clearAll() {
        state.faceShape = null;
        state.gender = null;
        state.material = null;
        state.maxPrice = 10000;
        state.sort = 'default';

        // Reset UI
        document.querySelectorAll('.chip.active').forEach(c => c.classList.remove('active'));
        document.getElementById('priceRange').value = 10000;
        document.getElementById('priceValue').textContent = '₹10,000';
        document.getElementById('sortSelect').value = 'default';
        document.getElementById('faceShapeHint').textContent = '';

        applyFilters();
    }

    /** Initialize filter event listeners */
    function init() {
        // Chip filters
        _setupChips('faceShapeFilter', 'faceShape', 'face');
        _setupChips('genderFilter', 'gender', 'gender');
        _setupChips('materialFilter', 'material', 'material');

        // Price range slider (debounced)
        const priceSlider = document.getElementById('priceRange');
        const priceLabel = document.getElementById('priceValue');

        const debouncedFilter = debounce(applyFilters, 200);

        priceSlider.addEventListener('input', () => {
            const val = parseInt(priceSlider.value);
            state.maxPrice = val;
            priceLabel.textContent = `₹${val.toLocaleString('en-IN')}`;
            debouncedFilter();
        });

        // Sort select
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            state.sort = e.target.value;
            applyFilters();
        });

        // Clear all button
        document.getElementById('clearFilters').addEventListener('click', clearAll);
    }

    return { applyFilters, clearAll, init, state };
})();
