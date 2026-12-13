
// GET HTML ELEMENTS

const welcome = document.getElementById("welcome");
const giftPage = document.getElementById("giftPage");
const cakePage = document.getElementById("cakePage");
const finalPage = document.getElementById("finalPage");

const openButton = document.getElementById("openButton");
const gift = document.getElementById("gift");
const cake = document.getElementById("cake");

const cakeInstruction =
  document.getElementById("cakeInstruction");

const confettiContainer =
  document.getElementById("confettiContainer");


// 1. BIRTHDAY COUNTDOWN

// January = 0 in JavaScript
const birthday = new Date(2027, 0, 24, 0, 0, 0);

function updateCountdown() {

  const now = new Date();
  const difference = birthday.getTime() - now.getTime();

  if (difference <= 0) {

    document.getElementById("days").textContent = "0";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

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

  document.getElementById("days").textContent = days;

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


// 2. PAGE TRANSITION

function showPage(page) {

  welcome.classList.add("hidden");
  giftPage.classList.add("hidden");
  cakePage.classList.add("hidden");
  finalPage.classList.add("hidden");

  page.classList.remove("hidden");
}


// 3. OPEN SURPRISE BUTTON

openButton.addEventListener("click", function() {

  showPage(giftPage);

  createConfetti();

});


// 4. OPEN GIFT BOX

gift.addEventListener("click", function() {

  gift.style.animation = "none";

  gift.style.transition =
    "transform 0.8s, opacity 0.8s";

  gift.style.transform =
    "scale(0) rotate(180deg)";

  gift.style.opacity = "0";

  setTimeout(function() {

    showPage(cakePage);

    createConfetti();

  }, 800);

});


// 5. DOUBLE-TAP DETECTION

let lastTap = 0;
let blowing = false;

cake.addEventListener("pointerdown", function(event) {

  if (blowing) return;

  const currentTime = Date.now();

  const tapDifference = currentTime - lastTap;

  if (tapDifference < 450 && tapDifference > 0) {

    blowCandles();

  }

  lastTap = currentTime;

});


// 6. BLOW CANDLES

function blowCandles() {

  if (blowing) return;

  blowing = true;

  // Remove all candle flames
  cake.classList.add("blown");

  cakeInstruction.textContent =
    "Make a wish! ✨";

  // Show smoke before final birthday page
  setTimeout(function() {

    createConfetti();

    showPage(finalPage);

    createConfetti();

  }, 2600);

}


// 7. CONFETTI ANIMATION

function createConfetti() {

  const colors = [
    "#ff62b7",
    "#ffe16b",
    "#9b7bff",
    "#6eeeff",
    "#ffffff",
    "#ff8b8b"
  ];

  for (let i = 0; i < 80; i++) {

    const piece = document.createElement("div");

    piece.className = "confetti";

    piece.style.left =
      Math.random() * 100 + "%";

    piece.style.background =
      colors[
        Math.floor(Math.random() * colors.length)
      ];

    piece.style.animationDuration =
      (2 + Math.random() * 3) + "s";

    piece.style.animationDelay =
      Math.random() + "s";

    confettiContainer.appendChild(piece);

    setTimeout(function() {

      piece.remove();

    }, 6000);

  }

}
