// ==========================================
// TYPING ANIMATION
// ==========================================

const words = [
    "Aspiring Software Engineer",
    "Web Developer",
    "AI Enthusiast",
    "FastAPI Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex--);

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex++);

    }

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentWord.length + 1) {

        speed = 1800;
        isDeleting = true;

    }

    if (isDeleting && charIndex === 0) {

        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// ==========================================
// DARK MODE
// ==========================================

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});


// ==========================================
// SCROLL REVEAL
// ==========================================

const hiddenElements = document.querySelectorAll(
    ".about, .skills, .projects, .experience, .certificates, .contact"
);

hiddenElements.forEach((el) => {

    el.classList.add("hidden");

});

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

hiddenElements.forEach((el) => observer.observe(el));


// ==========================================
// ACTIVE NAVBAR
// ==========================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ==========================================
// SMOOTH BUTTON EFFECT
// ==========================================

const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .project-links a"
);

buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0) scale(1)";

    });

});


// ==========================================
// CURRENT YEAR IN FOOTER
// ==========================================

const footer = document.querySelector("footer p");

if (footer) {

    const year = new Date().getFullYear();

    footer.innerHTML =
        `© ${year} Tejaswi Nagalingam | All Rights Reserved`;

}


// ==========================================
// PRELOADER (Optional)
// ==========================================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});