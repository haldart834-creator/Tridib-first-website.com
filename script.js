
/* =====================================
   BIRTHDAY DATE: 24 JANUARY 2027
   MIDNIGHT IN INDIA (IST)
===================================== */

const birthdayDate = new Date(
    "2027-01-24T00:00:00+05:30"
).getTime();

let sequenceStarted = false;
let candlesBlown = false;
let countdownTimer;
let lastTapTime = 0;


// =====================================
// HTML ELEMENTS
// =====================================

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const launchNumber = document.getElementById("launchNumber");
const launchCaption = document.querySelector(".launch-caption");
const launchText = document.querySelector(".launch-text");

const continueButton = document.getElementById("continueButton");

const cakeTap = document.getElementById("cakeTap");
const cakeInstruction = document.getElementById("cakeInstruction");
const smokeContainer = document.getElementById("smokeContainer");
const blownMessage = document.getElementById("blownMessage");


// =====================================
// CHANGE SCENES
// =====================================

function showScene(sceneName) {
    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    const target = document.getElementById(sceneName);

    if (target) {
        target.classList.add("active");
    }
}


// =====================================
// COUNTDOWN
// =====================================

function updateCountdown() {

    const difference = birthdayDate - Date.now();

    if (difference <= 0) {
        clearInterval(countdownTimer);
        startBirthdaySequence(false);
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
}


// =====================================
// 3-2-1 BIRTHDAY SEQUENCE
// =====================================

function startBirthdaySequence(isLate) {

    if (sequenceStarted) return;

    sequenceStarted = true;

    clearInterval(countdownTimer);

    showScene("launchScene");

    // If she opens the website after midnight
    if (isLate) {

        launchNumber.style.display = "none";

        launchCaption.textContent = "A LITTLE LATE...";

        launchText.textContent =
            "It's too late... but your surprise is still waiting! 💗";

        // Show late message before starting 3-2-1
        setTimeout(() => {
            begin321();
        }, 3000);

    } else {

        begin321();

    }
}


// =====================================
// START 3-2-1
// =====================================

function begin321() {

    launchNumber.style.display = "block";

    launchCaption.textContent =
        "GET READY FOR SOMETHING MAGICAL";

    launchText.textContent =
        "Your special moment is here!";

    let number = 3;

    launchNumber.textContent = number;
    launchNumber.classList.add("number-pop");

    const sequenceTimer = setInterval(() => {

        number--;

        if (number > 0) {

            launchNumber.textContent = number;

            launchNumber.classList.remove("number-pop");

            void launchNumber.offsetWidth;

            launchNumber.classList.add("number-pop");

        } else {

            clearInterval(sequenceTimer);

            showScene("birthdayScene");

        }

    }, 1000);
}


// =====================================
// CONTINUE BUTTON
// =====================================

if (continueButton) {

    continueButton.addEventListener("click", () => {

        showScene("cakeScene");

    });

}


// =====================================
// CONFETTI
// =====================================

function startConfetti() {

    const container = document.getElementById("particles");

    if (!container) return;

    const symbols = ["✨", "🎉", "⭐", "🎊"];

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 60 + "%";

        particle.style.animationDelay =
            Math.random() * 2 + "s";

        container.appendChild(particle);

        setTimeout(() => particle.remove(), 4000);
    }
}


// =====================================
// DOUBLE TAP CAKE
// =====================================

if (cakeTap) {

    cakeTap.addEventListener("pointerup", () => {

        if (candlesBlown) return;

        const currentTime = Date.now();

        if (currentTime - lastTapTime < 450) {
            blowCandles();
        }

        lastTapTime = currentTime;

    });

}


// =====================================
// BLOW CANDLES
// =====================================

function blowCandles() {

    if (candlesBlown) return;

    candlesBlown = true;

    document.querySelectorAll(".flame").forEach(flame => {
        flame.style.display = "none";
    });

    document.querySelectorAll(".candle").forEach(candle => {
        candle.style.opacity = "0.6";
    });

    if (cakeInstruction) {
        cakeInstruction.style.display = "none";
    }

    createSmoke();

    if (blownMessage) {
        blownMessage.classList.add("show");
    }

    startConfetti();

    setTimeout(() => {
        showScene("wishesScene");
    }, 3000);
}


// =====================================
// SMOKE EFFECT
// =====================================

function createSmoke() {

    if (!smokeContainer) return;

    for (let i = 0; i < 12; i++) {

        const smoke = document.createElement("span");

        smoke.className = "smoke";
        smoke.textContent = "〰";

        smoke.style.left =
            (35 + Math.random() * 30) + "%";

        smoke.style.animationDelay =
            Math.random() * 0.5 + "s";

        smokeContainer.appendChild(smoke);

        setTimeout(() => smoke.remove(), 2500);
    }
}


// =====================================
// INITIAL WEBSITE CHECK
// =====================================

if (Date.now() >= birthdayDate) {

    // Website opened after midnight
    startBirthdaySequence(true);

} else {

    // Website opened before midnight
    updateCountdown();

    countdownTimer = setInterval(updateCountdown, 250);

}
