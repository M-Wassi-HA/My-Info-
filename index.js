/*=====================================

WASSI HUSSAIN PORTFOLIO

script.js

======================================*/


/*=========================
Typing Effect
==========================*/

const typingText = document.querySelector(".typing");

const words = [
    "Web Designer",
    "HTML Developer",
    "CSS Expert",
    "AI Problem Solver",
    "Creative Thinker"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent = currentWord.substring(0, charIndex++);
    }

    else {

        typingText.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length + 1) {

        deleting = true;

        speed = 1500;

    }

    if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex++;

        if (wordIndex >= words.length) {

            wordIndex = 0;

        }

    }

    setTimeout(typeEffect, speed);

}

typeEffect();



/*=========================
Mobile Menu
==========================*/

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    }

    else {

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

});


/*=========================
Close Menu on Click
==========================*/

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


/*=========================
Scroll Progress Bar
==========================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / height) * 100;

    progressBar.style.width = progress + "%";

});


/*=========================
Navbar Background
==========================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(0,0,0,.92)";

        navbar.style.boxShadow = "0 10px 30px rgba(0,229,255,.2)";

    }

    else {

        navbar.style.background = "rgba(0,0,0,.45)";

        navbar.style.boxShadow = "none";

    }

});


/*=========================
Reveal Animation
==========================*/

const reveals = document.querySelectorAll(
    ".about-card,.skill,.project-card,.contact form"
);

function reveal() {

    reveals.forEach(item => {

        const windowHeight = window.innerHeight;

        const top = item.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            item.style.opacity = "1";

            item.style.transform = "translateY(0)";

        }

    });

}

reveals.forEach(item => {

    item.style.opacity = "0";

    item.style.transform = "translateY(50px)";

    item.style.transition = ".8s ease";

});

window.addEventListener("scroll", reveal);

reveal();



/*=========================
Active Navbar Links
==========================*/

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*=========================
Smooth Button Hover
==========================*/

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mousemove", e => {

        const rect = btn.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        btn.style.setProperty("--x", x + "px");

        btn.style.setProperty("--y", y + "px");

    });

});


/*=========================
Console Message
==========================*/

console.log("%cPortfolio by Wassi Hussain", "color:#00e5ff;font-size:20px;font-weight:bold;");