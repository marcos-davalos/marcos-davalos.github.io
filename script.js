const currentYear = new Date().getFullYear();

document.getElementById("year").textContent = currentYear;

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll("nav a:not(.logo)");

window.addEventListener("scroll", updateNavigation);

function updateNavigation() {
    let currentSection = "home";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

updateNavigation();

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

