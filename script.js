
// =================================
// SNEHA BIRTHDAY SURPRISE WEBSITE
// =================================


// 1. COUNTDOWN TIMER

const birthdayDate = new Date(2027, 0, 24, 0, 0, 0);

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const birthdayStatus = document.getElementById("birthday-status");

function updateCountdown() {

    const now = new Date();
    const difference = birthdayDate.getTime() - now.getTime();

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        birthdayStatus.textContent =
            "It's Sneha's special day! Happy Birthday! ♡";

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

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    birthdayStatus.textContent = "24 January 2027 ♡";
}

// Start immediately
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);


// 2. OPEN GIFT BOX

const giftButton = document.getElementById("gift-button");
const introPage = document.getElementById("intro");
const cakePage = document.getElementById("cake-page");

giftButton.addEventListener("click", function () {

    introPage.classList.remove("active");

    cakePage.classList.add("active");

});


// 3. DOUBLE-TAP TO BLOW CANDLES

const cakeArea = document.getElementById("cake-area");
const cakeInstruction = document.getElementById("cake-instruction");
const birthdayMessage = document.getElementById("birthday-message");
const smokeContainer = document.getElementById("smoke-container");

let lastTap = 0;
let blown = false;

function blowCandles() {

    if (blown) return;

    blown = true;

    // Remove candle flames
    cakeArea.classList.add("blown");

    // Update instruction
    cakeInstruction.textContent =
        "You made a wish! Happy Birthday, Sneha! ♡";

    // Show birthday message
    birthdayMessage.classList.add("show");

    // Create smoke
    const candlePositions = [103, 140, 177];

    candlePositions.forEach(function (position) {

        const smoke = document.createElement("div");

        smoke.classList.add("smoke");

        smoke.style.left = position + "px";
        smoke.style.top = "25px";

        smokeContainer.appendChild(smoke);

        setTimeout(function () {
            smoke.remove();
        }, 1600);

    });

}


// 4. DOUBLE-TAP DETECTION

cakeArea.addEventListener("click", function () {

    if (blown) return;

    const currentTime = Date.now();

    if (currentTime - lastTap < 400) {

        blowCandles();

        lastTap = 0;

    } else {

        lastTap = currentTime;

    }

});


// 5. KEYBOARD ACCESSIBILITY

cakeArea.addEventListener("keydown", function (event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        blowCandles();

    }

});
