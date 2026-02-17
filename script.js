/* ==================================================================
   VINTAGE AIRMAIL LETTER — Interaction Script
   ================================================================== */
(function () {
    'use strict';

    const envelopeScene = document.getElementById('envelopeScene');
    const envelope = document.getElementById('envelope');
    const clickHint = document.getElementById('clickHint');
    const letterOverlay = document.getElementById('letterOverlay');
    const letterContent = document.getElementById('letterContent');
    const btnClose = document.getElementById('btnClose');
    const dustContainer = document.getElementById('dustContainer');

    let isOpen = false;

    // =============== DUST PARTICLES ===============
    (function createDust() {
        const count = 20;
        for (let i = 0; i < count; i++) {
            const d = document.createElement('div');
            d.className = 'dust';
            d.style.left = Math.random() * 100 + '%';
            const size = Math.random() * 2.5 + 1;
            d.style.width = size + 'px';
            d.style.height = size + 'px';
            d.style.animationDuration = (Math.random() * 18 + 12) + 's';
            d.style.animationDelay = (Math.random() * 12) + 's';
            d.style.opacity = Math.random() * 0.25 + 0.1;
            dustContainer.appendChild(d);
        }
    })();

    // =============== OPEN LETTER ===============
    envelope.addEventListener('click', openLetter);
    envelope.addEventListener('touchend', function (e) {
        e.preventDefault();
        openLetter();
    });

    function openLetter() {
        if (isOpen) return;
        isOpen = true;

        // Hide hint
        clickHint.style.opacity = '0';
        clickHint.style.transition = 'opacity 0.3s';

        // Slide envelope away
        envelopeScene.classList.add('hidden');

        // Show letter
        setTimeout(() => {
            letterOverlay.classList.add('visible');
            animateText();
        }, 600);
    }

    // =============== TEXT ANIMATION ===============
    function animateText() {
        const items = letterContent.querySelectorAll('.l-para, .l-closing, .l-signature, .l-ps');
        items.forEach((el, i) => {
            el.style.animation = `writeFadeIn 0.7s ease forwards ${0.6 + i * 0.5}s`;
        });

        // Date & greeting show immediately
        const date = letterContent.querySelector('.l-date');
        const greeting = letterContent.querySelector('.l-greeting');
        if (date) date.style.opacity = '1';
        if (greeting) greeting.style.opacity = '1';
    }

    // =============== CLOSE LETTER ===============
    btnClose.addEventListener('click', closeLetter);
    letterOverlay.addEventListener('click', function (e) {
        if (e.target === letterOverlay) closeLetter();
    });

    function closeLetter() {
        letterOverlay.classList.remove('visible');

        setTimeout(() => {
            isOpen = false;
            envelopeScene.classList.remove('hidden');
            clickHint.style.opacity = '';
            clickHint.style.transition = '';

            // Reset text
            const items = letterContent.querySelectorAll('.l-para, .l-closing, .l-signature, .l-ps');
            items.forEach(el => {
                el.style.animation = 'none';
                el.style.opacity = '0';
            });
        }, 700);
    }

})();
