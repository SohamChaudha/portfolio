const text = [
    "Frontend Developer",
    "Computer Engineer",
    "Web Designer",
    "Cybersecurity Enthusiast"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

const typing = document.querySelector(".typing");

function typeEffect() {

    if (index >= text.length) {
        index = 0;
    }

    currentText = text[index];

    if (!isDeleting) {
        typing.textContent = currentText.substring(0, charIndex++);
    } else {
        typing.textContent = currentText.substring(0, charIndex--);
    }

    if (!isDeleting && charIndex === currentText.length + 1) {

        isDeleting = true;

        setTimeout(typeEffect, 1000);

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        index++;

        setTimeout(typeEffect, 300);

    } else {

        setTimeout(typeEffect, isDeleting ? 50 : 100);

    }
}

typeEffect();

/* SCROLL ANIMATION */

const cards = document.querySelectorAll(
    ".project-card, .skill-card, .cert-card, .about-card"
);

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s";
});