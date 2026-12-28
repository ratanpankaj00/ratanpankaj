const toggleButton = document.getElementById("animation-toggle");

let animationRunning = true;
let animationTimer;

function scheduleNext(delay) {
    animationTimer = setTimeout(typeEffect, delay);
}

function typeEffect() {

    if (!animationRunning) return;

    let currentSentence = sentences[sentenceIndex];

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

// const toggleButton = document.getElementById("animation-toggle");
const toggleIcon = toggleButton.querySelector("img");


toggleButton.addEventListener("click", function () {

    animationRunning = !animationRunning;

    if (animationRunning) {
        // Resume animation
        toggleIcon.src = "Images/pause.svg";
        toggleIcon.alt = "Pause";

        typeEffect();

    } else {
        // Pause animation
        clearTimeout(animationTimer);

        toggleIcon.src = "Images/play.svg";
        toggleIcon.alt = "Play";
    }
});

typeEffect();