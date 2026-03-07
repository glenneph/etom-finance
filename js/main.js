document.addEventListener('DOMContentLoaded', function () {
    initTabs();
    initNavbarScroll();
    initNavLinks();
    initHoverVideo();
});

function initHoverVideo() {
    const freeText = document.querySelector('.free-text');
    const hoverVideo = document.querySelector('.hover-video');

    if (freeText && hoverVideo) {
        freeText.addEventListener('mouseenter', function () {
            hoverVideo.currentTime = 0;
            hoverVideo.play().catch(() => { });
        });

        freeText.addEventListener('mouseleave', function () {
            hoverVideo.pause();
            hoverVideo.currentTime = 0;
        });
    }
}

function initNavLinks() {
    document.addEventListener('click', function (e) {
        const link = e.target.closest('[data-navigate-tab]');
        if (!link) return;

        e.preventDefault();
        const tabName = link.dataset.navigateTab;
        const targetTab = document.querySelector('.tab[data-tab="' + tabName + '"]');

        if (targetTab) {
            // Programmatically click the tab to reuse existing logic
            targetTab.click();

            // Scroll to section
            const section = document.getElementById('experiments');
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

function initVideoLoop() {
    const desktopVideo = document.querySelector('.hero-video-desktop video');
    const mobileVideo = document.querySelector('.hero-video-mobile video');

    // Force loop via JS since native HTML loop drops on mobile power saving
    function enforceAggressiveLoop(video) {
        if (!video) return;
        video.loop = false; // Disable native loop to rely entirely on JS
        video.addEventListener('ended', function () {
            this.currentTime = 0;
            this.play().catch(e => console.log("Loop play failed: ", e));
        });

        // Safari fallback for skipped ended events
        video.addEventListener('timeupdate', function () {
            if (this.currentTime >= this.duration - 0.2) {
                this.currentTime = 0;
                this.play().catch(e => console.log("Timeupdate play failed: ", e));
            }
        });
    }

    enforceAggressiveLoop(desktopVideo);
    enforceAggressiveLoop(mobileVideo);

    const mobileQuery = window.matchMedia('(max-width: 480px)');

    function handleBreakpoint(e) {
        if (e.matches) {
            // Mobile
            if (desktopVideo) desktopVideo.pause();
            if (mobileVideo) {
                mobileVideo.currentTime = 0;
                mobileVideo.play().catch(e => console.log('Mobile video autoplay prevented:', e));
            }
        } else {
            // Desktop/Tablet
            if (mobileVideo) mobileVideo.pause();
            if (desktopVideo) {
                desktopVideo.currentTime = 0;
                desktopVideo.play().catch(e => console.log('Desktop video autoplay prevented:', e));
            }
        }
    }

    mobileQuery.addEventListener('change', handleBreakpoint);
    handleBreakpoint(mobileQuery);
}

function initTabs() {
    const tabs = document.querySelectorAll('.tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            const tabIcon = this.querySelector('.tab-icon');
            tabs.forEach(t => {
                const icon = t.querySelector('.tab-icon');
                if (icon) {
                    if (t.classList.contains('active')) {
                        icon.classList.remove('grayscale');
                    } else {
                        icon.classList.add('grayscale');
                    }
                }
            });

            const tabName = this.dataset.tab;
            handleTabChange(tabName);
        });
    });
}

function handleTabChange(tabName) {
    const cardsRow = document.querySelector('.cards-row');

    if (tabName === 'experiment') {
        cardsRow.innerHTML = `
            <a href="https://emi-calculator01.netlify.app" target="_blank" rel="noopener noreferrer" class="card-link">
                <article class="card">
                    <div class="card-image">
                        <img src="assets/EMI-Calculator-banner.png" alt="EMI Calculator banner">
                    </div>
                    <div class="card-content">
                        <h3 class="card-title">EMI Calculator</h3>
                        <p class="card-description">Discover EMI calculations for your loan amount and evaluate pre-payment options.</p>
                    </div>
                </article>
            </a>
            <a href="https://finschool.netlify.app/calculator" target="_blank" rel="noopener noreferrer" class="card-link">
                <article class="card">
                    <div class="card-image">
                        <img src="assets/Multiloan-Calculator-banner.png" alt="Multi-Loan Calculator banner">
                    </div>
                    <div class="card-content">
                        <h3 class="card-title">Multi-Loan Calculator</h3>
                        <p class="card-description">Gather all your loans and determine how much time you can save by making pre-payments.</p>
                    </div>
                </article>
            </a>
        `;
    } else if (tabName === 'resource') {
        cardsRow.innerHTML = `
            <a href="https://small-carnation-b33.notion.site/Learn-Investing-FinSchool-295fbe91669480f9b6a7c1c4f4517e93?pvs=74" target="_blank" rel="noopener noreferrer" class="card-link">
                <article class="card">
                    <div class="card-image">
                        <img src="assets/LearnFinance-banner.png" alt="Learn Finance banner">
                    </div>
                    <div class="card-content">
                        <h3 class="card-title">Learn Finance</h3>
                        <p class="card-description">Go from zero to investing in 1 week</p>
                    </div>
                </article>
            </a>
        `;
    }
}

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}
