// Logo scroll to top
document.addEventListener('DOMContentLoaded', function() {
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// Navbar scroll effect and progressive fade content
let lastScrollY = 0;
let ticking = false;

function updateNavbar() {
    const navbar = document.querySelector('.navbar');
    const currentScrollY = window.scrollY;

    if (currentScrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScrollY = currentScrollY;
    ticking = false;
}

window.addEventListener('scroll', function() {
    const fadeContent = document.querySelector('.fade-content');
    const features = document.querySelector('.features');

    if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
    }

    // Progressive fade out/in based on scroll position with upward pull
    if (features && fadeContent) {
        const currentScrollY = window.scrollY;

        // If at the very top, always reset to fully visible
        if (currentScrollY === 0) {
            fadeContent.style.opacity = '1';
            fadeContent.style.transform = 'translateY(0)';
        } else {
            const featuresTop = features.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            const fadeStartPoint = windowHeight * 0.8; // Start fading at 80% viewport
            const fadeEndPoint = windowHeight * 0.3;   // Complete fade at 30% viewport

            if (featuresTop <= fadeStartPoint && featuresTop >= fadeEndPoint) {
                // Calculate opacity and translate based on scroll position
                const fadeRange = fadeStartPoint - fadeEndPoint;
                const currentPosition = featuresTop - fadeEndPoint;
                const progress = 1 - (currentPosition / fadeRange); // 0 to 1 (0 = visible, 1 = hidden)

                const opacity = 1 - progress;
                const translateY = progress * -100; // Pull up to -100px

                fadeContent.style.opacity = opacity;
                fadeContent.style.transform = `translateY(${translateY}px)`;
            } else if (featuresTop > fadeStartPoint) {
                // Fully visible
                fadeContent.style.opacity = '1';
                fadeContent.style.transform = 'translateY(0)';
            } else if (featuresTop < fadeEndPoint) {
                // Fully hidden and pulled up
                fadeContent.style.opacity = '0';
                fadeContent.style.transform = 'translateY(-100px)';
            }
        }
    }
});

// Feature pills autoplay
document.addEventListener('DOMContentLoaded', function() {
    const pills = document.querySelectorAll('.feature-pill');
    const showcaseItems = document.querySelectorAll('.showcase-item');
    let currentIndex = 0;
    const duration = 8000; // 8 seconds per pill
    let autoplayInterval;

    function switchPill() {
        // Remove active class from all pills and showcase items
        pills.forEach(pill => {
            pill.classList.remove('active');
        });
        showcaseItems.forEach(item => {
            item.classList.remove('active');
        });

        // Move to next pill
        currentIndex = (currentIndex + 1) % pills.length;

        // Add active class to current pill and showcase item
        pills[currentIndex].classList.add('active');
        showcaseItems[currentIndex].classList.add('active');
    }

    function activateContent(index) {
        // Clear existing interval
        clearInterval(autoplayInterval);

        // Remove active from all
        pills.forEach(p => p.classList.remove('active'));
        showcaseItems.forEach(item => item.classList.remove('active'));

        // Set new current index
        currentIndex = index;

        // Activate clicked pill and corresponding content
        pills[currentIndex].classList.add('active');
        showcaseItems[currentIndex].classList.add('active');

        // Restart autoplay
        autoplayInterval = setInterval(switchPill, duration);
    }

    // Start autoplay after initial pill completes
    autoplayInterval = setInterval(switchPill, duration);

    // Allow manual click
    pills.forEach((pill, index) => {
        pill.addEventListener('click', function() {
            activateContent(index);
        });
    });
});

// Benefit cards scroll animation
window.addEventListener('scroll', function() {
    const benefitCards = document.querySelectorAll('.benefit-card');
    const windowHeight = window.innerHeight;

    benefitCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        // Define the animation range
        const fadeStartPoint = windowHeight * 0.9; // Start fading when 90% down viewport
        const fadeEndPoint = windowHeight * 0.3;   // Fully visible at 30% down viewport

        if (cardTop <= fadeStartPoint && cardTop >= fadeEndPoint) {
            // Calculate progress (0 to 1)
            const fadeRange = fadeStartPoint - fadeEndPoint;
            const currentPosition = cardTop - fadeEndPoint;
            const progress = 1 - (currentPosition / fadeRange); // 0 = just starting, 1 = fully visible

            const opacity = progress;
            const translateY = (1 - progress) * -100; // Start 100px above, move down to 0

            card.style.opacity = opacity;
            card.style.transform = `translateY(${translateY}px)`;
        } else if (cardTop > fadeStartPoint) {
            // Not visible yet
            card.style.opacity = '0';
            card.style.transform = 'translateY(-100px)';
        } else if (cardTop < fadeEndPoint) {
            // Fully visible
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// Section title word animation on scroll
window.addEventListener('scroll', function() {
    const sectionTitle = document.querySelector('.section-title');
    if (!sectionTitle) return;

    const wordDrop = sectionTitle.querySelector('.word-drop');
    const wordRise = sectionTitle.querySelector('.word-rise');

    if (!wordDrop || !wordRise) return;

    const titleTop = sectionTitle.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    const triggerPoint = windowHeight * 0.75; // Trigger when title is 75% down viewport

    // Only animate once when scrolling into view
    if (titleTop <= triggerPoint && !wordDrop.classList.contains('animate')) {
        wordDrop.classList.add('animate');
        wordRise.classList.add('animate');
    }
});

// Section footer word animation on scroll
window.addEventListener('scroll', function() {
    const sectionFooter = document.querySelector('.section-footer');
    if (!sectionFooter) return;

    const wordJumpLeft = sectionFooter.querySelector('.word-jump-left');
    const wordSlideRight = sectionFooter.querySelector('.word-slide-right');

    if (!wordJumpLeft || !wordSlideRight) return;

    const footerTop = sectionFooter.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    const triggerPoint = windowHeight * 0.8; // Trigger when footer is 80% down viewport

    // Only animate once when scrolling into view
    if (footerTop <= triggerPoint && !wordJumpLeft.classList.contains('animate')) {
        wordJumpLeft.classList.add('animate');
        wordSlideRight.classList.add('animate');
    }
});

// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });

    // Modal functionality
    const modalLinks = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close');

    // Open modal
    modalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal when clicking X
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        }
    });

    // Privacy Settings - Save button
    const privacySaveBtn = document.querySelector('.privacy-save-btn');
    if (privacySaveBtn) {
        privacySaveBtn.addEventListener('click', function() {
            // Get checkbox values
            const analyticsChecked = document.getElementById('analytics-cookies').checked;
            const marketingChecked = document.getElementById('marketing-cookies').checked;
            const emailUpdatesChecked = document.getElementById('email-updates').checked;
            const caseNotificationsChecked = document.getElementById('case-notifications').checked;

            // Save to localStorage
            localStorage.setItem('privacy-settings', JSON.stringify({
                analytics: analyticsChecked,
                marketing: marketingChecked,
                emailUpdates: emailUpdatesChecked,
                caseNotifications: caseNotificationsChecked
            }));

            // Show confirmation
            const originalText = this.textContent;
            this.textContent = 'Saved!';
            this.style.background = '#4caf50';

            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '#d4af37';

                // Close modal after save
                const modal = document.getElementById('privacy-settings');
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }, 1500);
        });
    }

    // Load saved privacy settings
    const savedSettings = localStorage.getItem('privacy-settings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        if (document.getElementById('analytics-cookies')) {
            document.getElementById('analytics-cookies').checked = settings.analytics || false;
        }
        if (document.getElementById('marketing-cookies')) {
            document.getElementById('marketing-cookies').checked = settings.marketing || false;
        }
        if (document.getElementById('email-updates')) {
            document.getElementById('email-updates').checked = settings.emailUpdates || false;
        }
        if (document.getElementById('case-notifications')) {
            document.getElementById('case-notifications').checked = settings.caseNotifications || false;
        }
    }

    // Showcase button actions
    const showcaseButtons = document.querySelectorAll('.showcase-btn');
    showcaseButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            // Get the parent showcase item to find its index
            const showcaseItem = this.closest('.showcase-item');
            const dataContent = showcaseItem ? showcaseItem.getAttribute('data-content') : null;

            // If it's Service Cases (data-content="0"), scroll to service cases section
            if (dataContent === '0') {
                const serviceCasesSection = document.getElementById('service-cases-section');
                if (serviceCasesSection) {
                    serviceCasesSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            } else {
                // For all other buttons, go to form.html
                window.location.href = 'form.html';
            }
        });
    });

    // Card flip on mobile (touch/click)
    const ctaCardFlips = document.querySelectorAll('.cta-card-flip');
    ctaCardFlips.forEach(card => {
        card.addEventListener('click', function(e) {
            // Only toggle on mobile/tablet (max-width 1024px)
            if (window.innerWidth <= 1024) {
                this.classList.toggle('flipped');
            }
        });
    });

    // Auto flip cards back to front on scroll
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        // Clear previous timeout
        clearTimeout(scrollTimeout);

        // Set new timeout to flip cards back after scrolling stops
        scrollTimeout = setTimeout(function() {
            ctaCardFlips.forEach(card => {
                card.classList.remove('flipped');
            });
        }, 150); // Wait 150ms after scroll stops
    });
});
