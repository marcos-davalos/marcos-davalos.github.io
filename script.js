
// ========================================
// 01. WEBSITE ELEMENTS
// ========================================

const header = document.querySelector("header");

const sections = document.querySelectorAll("main > section");

const navLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

const backToTop = document.getElementById("back-to-top");

const year = document.getElementById("year");


// ========================================
// 02. COPYRIGHT YEAR
// ========================================

year.textContent = new Date().getFullYear();


// ========================================
// 03. RESPONSIVE HEADER
// ========================================

function updateHeaderHeight() {

    document.documentElement.style.setProperty(
        "--header-height",
        header.offsetHeight + "px"
    );

}

updateHeaderHeight();

if ("ResizeObserver" in window) {

    const observer = new ResizeObserver(() => {

        updateHeaderHeight();
        scheduleUpdate();

    });

    observer.observe(header);

}


// ========================================
// 04. ACTIVE NAVIGATION
// ========================================

function updateNavigation() {

    let currentSection = "home";

    const threshold = header.offsetHeight + 80;

    sections.forEach(section => {

        if (section.getBoundingClientRect().top <= threshold) {

            currentSection = section.id;

        }

    });

    const maximumScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

    // Highlight Contact when the visitor reaches the bottom.

    if (
        maximumScroll > 0 &&
        window.scrollY >= maximumScroll - 5
    ) {

        currentSection = "contact";

    }

    navLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


// ========================================
// 05. BACK-TO-TOP VISIBILITY
// ========================================

function updateBackToTop() {

    backToTop.hidden = window.scrollY <= 400;

}


// ========================================
// 06. BACK-TO-TOP FUNCTIONALITY
// ========================================

backToTop.addEventListener("click", () => {

    // Move keyboard focus before the button disappears.

    document.querySelector("#home h1").focus({
        preventScroll: true
    });

    // Update the current section in the URL.

    window.history.replaceState(null, "", "#home");

    // Respect the user's motion preference.

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });

});


// ========================================
// 07. EFFICIENT SCROLL UPDATES
// ========================================

let isUpdating = false;

function scheduleUpdate() {

    if (!isUpdating) {

        window.requestAnimationFrame(() => {

            updateNavigation();
            updateBackToTop();

            isUpdating = false;

        });

        isUpdating = true;

    }

}


// ========================================
// 08. EVENT LISTENERS
// ========================================

window.addEventListener("scroll", scheduleUpdate, {
    passive: true
});

window.addEventListener("resize", () => {

    updateHeaderHeight();
    scheduleUpdate();

});

window.addEventListener("load", () => {

    updateHeaderHeight();
    scheduleUpdate();

});


// ========================================
// 09. PROJECT DETAILS
// ========================================

const projectDetails = document.querySelectorAll(
    ".project-details"
);

projectDetails.forEach(details => {

    details.addEventListener("toggle", scheduleUpdate);

});


// ========================================
// 10. INITIALIZE
// ========================================

updateNavigation();
updateBackToTop();
