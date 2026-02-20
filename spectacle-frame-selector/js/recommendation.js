/* ══════════════════════════════════════════════
   RECOMMENDATION.JS — Face Shape Recommendation
   ══════════════════════════════════════════════ */

const Recommendation = (() => {
    /** Map of face shapes to recommended frame shapes + description */
    const guide = {
        oval: {
            recommended: ['square', 'aviator', 'wayfarer', 'rectangle'],
            description: 'Lucky you! Oval faces suit most frame styles. Try bold geometric shapes to add definition.'
        },
        round: {
            recommended: ['rectangle', 'square', 'cat-eye'],
            description: 'Angular and geometric frames add contrast and structure to soft, round features.'
        },
        square: {
            recommended: ['round', 'oval', 'rimless', 'aviator'],
            description: 'Rounded and curved frames soften strong jawlines and angular features.'
        },
        heart: {
            recommended: ['aviator', 'rimless', 'wayfarer', 'oval'],
            description: 'Bottom-heavy or rimless frames balance a wider forehead and narrow chin.'
        },
        diamond: {
            recommended: ['oval', 'rimless', 'cat-eye', 'round'],
            description: 'Oval and cat-eye frames highlight cheekbones while softening narrow features.'
        }
    };

    /** Filter frames by face shape compatibility */
    function recommendFrames(faceShape) {
        if (!faceShape) return frames;
        return frames.filter(frame => frame.faceShape.includes(faceShape));
    }

    /** Show hint text below the face shape filter */
    function showHint(faceShape) {
        const hintEl = document.getElementById('faceShapeHint');
        if (!faceShape || !guide[faceShape]) {
            hintEl.textContent = '';
            return;
        }
        hintEl.textContent = guide[faceShape].description;
    }

    /** Get recommended frame shapes for a face shape */
    function getRecommendedShapes(faceShape) {
        return guide[faceShape] ? guide[faceShape].recommended : [];
    }

    /** Initialize */
    function init() {
        // Recommendation is driven by the face shape filter chips in filter.js.
        // This module provides the data/logic layer.
    }

    return { recommendFrames, showHint, getRecommendedShapes, init };
})();
