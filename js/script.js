
/* =========================================
   1. SCROLL REVEAL ANIMATIONS
========================================= */

// Select the elements we want to animate
const revealElements = document.querySelectorAll(
    '.hero-content, .hero-image, .highlight, .section, ' +
    '.experience-card, .skill-card, .project-card, .education-card'
);

// Check whether the browser supports IntersectionObserver
if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    // Stop observing once the element is visible
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {

        element.classList.add('reveal');

        revealObserver.observe(element);

    });

}


/* =========================================
   2. ACTIVE NAVIGATION
========================================= */

const navigationLinks = document.querySelectorAll('.nav-links a');

const pageSections = document.querySelectorAll(
    'main section[id]'
);

if ('IntersectionObserver' in window) {

    const navigationObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentSection = entry.target.id;

                    navigationLinks.forEach(link => {

                        const targetSection = link.getAttribute('href');

                        if (targetSection === `#${currentSection}`) {

                            link.classList.add('active');

                            link.setAttribute('aria-current', 'location');

                        } else {

                            link.classList.remove('active');

                            link.removeAttribute('aria-current');

                        }

                    });

                }

            });

        },
        {
            rootMargin: '-20% 0px -65% 0px'
        }
    );

    pageSections.forEach(section => {

        navigationObserver.observe(section);

    });

}


/* =========================================
   3. DYNAMIC COPYRIGHT YEAR
========================================= */

const currentYearElement = document.querySelector('#current-year');

if (currentYearElement) {

    currentYearElement.textContent = new Date().getFullYear();

}


/* =========================================
   4. CONSOLE MESSAGE
========================================= */

console.log(
    'Welcome to Praveen Choragudi\'s Portfolio!'
);
