
// ========================================
// 1. AUTOMATIC COPYRIGHT YEAR
// ========================================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// ========================================
// 2. WEBSITE ELEMENTS
// ========================================

const header = document.querySelector("header");
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");
const backToTop = document.getElementById("back-to-top");


// ========================================
// 3. RESPONSIVE HEADER HEIGHT
// ========================================

function updateHeaderHeight() {

    const headerHeight = header.offsetHeight;

    document.documentElement.style.setProperty(
        "--header-height",
        headerHeight + "px"
    );

}

updateHeaderHeight();

window.addEventListener("resize", updateHeaderHeight);

if ("ResizeObserver" in window) {

    const headerObserver = new ResizeObserver(updateHeaderHeight);

    headerObserver.observe(header);

}


// ========================================
// 4. ACTIVE NAVIGATION
// ========================================

function updateNavigation() {

    let currentSection = "home";

    const headerHeight = header.offsetHeight;
    const scrollPosition = window.scrollY;

    const pageHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;

    const maximumScroll = pageHeight - viewportHeight;

    // Identify the current visible section.

    sections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop <= headerHeight + 80) {

            currentSection = section.id;

        }

    });

    // Correctly highlight Contact at the bottom.

    if (
        maximumScroll > 0 &&
        scrollPosition >= maximumScroll - 5
    ) {

        currentSection = "contact";

    }

    // Update navigation appearance and accessibility.

    navLinks.forEach(link => {

        const destination = link.getAttribute("href");

        if (destination === "#" + currentSection) {

            link.classList.add("active");
            link.setAttribute("aria-current", "location");

        } else {

            link.classList.remove("active");
            link.removeAttribute("aria-current");

        }

    });

}


// ========================================
// 5. BACK-TO-TOP BUTTON VISIBILITY
// ========================================

function updateBackToTop() {

    backToTop.hidden = window.scrollY <= 400;

}


// ========================================
// 6. BACK-TO-TOP FUNCTIONALITY
// ========================================

backToTop.addEventListener("click", () => {

    // Update the URL to reflect the home section.

    window.history.replaceState(null, "", "#home");

    // Respect the visitor's motion preferences.

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Move keyboard focus before the button disappears.

    document.querySelector("#home h1").focus({
        preventScroll: true
    });

    // Return to the top.

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });

});


// ========================================
// 7. EFFICIENT SCROLL UPDATES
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

window.addEventListener("scroll", scheduleUpdate, {
    passive: true
});

window.addEventListener("resize", scheduleUpdate);

window.addEventListener("load", scheduleUpdate);


// ========================================
// 8. INITIALIZE WEBSITE
// ========================================

updateNavigation();
updateBackToTop();
