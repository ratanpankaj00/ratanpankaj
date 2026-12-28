const sentences = [
    "Hello! I'm Ratan Pankaj",
    "Pursuing B.Tech in AI at NIT Rourkela.",
];

const typedText = document.getElementById("typed-text");
const toggleButton = document.getElementById("animation-toggle");
const toggleIcon = toggleButton.querySelector("img");

let sentenceIndex = 0;
let charIndex = 0;
let deleting = false;

let animationTimer = null;
let userPaused = false;


// Schedule the next animation step
function scheduleNext(delay) {
    clearTimeout(animationTimer);
    animationTimer = null;

    if (!userPaused && !document.hidden) {
        animationTimer = setTimeout(typeEffect, delay);
    }
}


// Typing and deleting animation
function typeEffect() {

    animationTimer = null;

    if (userPaused || document.hidden) return;

    const currentSentence = sentences[sentenceIndex];

    if (!deleting) {

        typedText.textContent = currentSentence.slice(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentSentence.length) {
            deleting = true;
            scheduleNext(1500);
        } else {
            scheduleNext(50);
        }

    } else {

        typedText.textContent = currentSentence.slice(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            sentenceIndex = (sentenceIndex + 1) % sentences.length;
            scheduleNext(400);
        } else {
            scheduleNext(25);
        }
    }
}


// Update play/pause button
function updateButton() {
    toggleIcon.src = userPaused
        ? "Images/play.svg"
        : "Images/pause.svg";

    toggleIcon.alt = userPaused ? "Play" : "Pause";
}


// Play/pause button
toggleButton.addEventListener("click", function () {

    userPaused = !userPaused;
    updateButton();

    if (userPaused) {
        clearTimeout(animationTimer);
        animationTimer = null;
    } else {
        typeEffect();
    }
});


// Pause when switching to another browser tab
document.addEventListener("visibilitychange", function () {

    if (document.hidden) {
        clearTimeout(animationTimer);
        animationTimer = null;
    } else if (!userPaused && animationTimer === null) {
        typeEffect();
    }
});


// Start animation once
updateButton();
typeEffect();