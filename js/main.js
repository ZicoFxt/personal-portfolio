// Esperar a que cargue el documento
document.addEventListener("DOMContentLoaded", () => {
    console.log("Portafolio iniciado correctamente");
});
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "🌙 Cambiar tema";
    } else {
        themeToggle.textContent = "☀️ Cambiar tema";
    }
});
const animatedElements = document.querySelectorAll(
    ".skill-card, .project-card, .about-card, .contact-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-section");
            observer.unobserve(entry.target);
        }
    });
});

animatedElements.forEach((element) => {
    element.classList.add("hidden-section");
    observer.observe(element);
});