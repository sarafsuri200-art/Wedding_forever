// Envelope Opening Animation

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");

const envelopeScreen = document.getElementById("envelopeScreen");
const mainContent = document.getElementById("mainContent");

openButton.addEventListener("click", function () {

    envelope.classList.add("open");

    setTimeout(function () {

        envelopeScreen.classList.add("hide");
        mainContent.classList.add("show");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1800);

});


// Scratch to Reveal Animation

const scratchCanvas = document.getElementById("scratchCanvas");
const scratchHint = document.getElementById("scratchHint");

const scratchCard = document.querySelector(".scratch-card");

const ctx = scratchCanvas.getContext("2d");

let isScratching = false;
let scratchFinished = false;


// Draw glitter heart

function drawGlitterHeart() {

    ctx.clearRect(0, 0, 300, 270);

    ctx.save();

    ctx.beginPath();

    ctx.moveTo(150, 235);

    ctx.bezierCurveTo(
        15, 145,
        25, 55,
        95, 70
    );

    ctx.bezierCurveTo(
        125, 75,
        145, 100,
        150, 115
    );

    ctx.bezierCurveTo(
        155, 100,
        175, 75,
        205, 70
    );

    ctx.bezierCurveTo(
        275, 55,
        285, 145,
        150, 235
    );

    ctx.closePath();

    // Pink glitter background

    const gradient = ctx.createLinearGradient(
        50, 50, 250, 230
    );

    gradient.addColorStop(0, "#e7a1ba");
    gradient.addColorStop(0.5, "#a84c73");
    gradient.addColorStop(1, "#e7a1ba");

    ctx.fillStyle = gradient;
    ctx.fill();

    // Glitter effect

    ctx.clip();

    for (let i = 0; i < 450; i++) {

        const x = Math.random() * 300;
        const y = Math.random() * 270;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            Math.random() * 1.5,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.fill();
    }

    ctx.restore();

}


// Initialize heart

drawGlitterHeart();


// Get touch or mouse position

function getPosition(event) {

    const rect = scratchCanvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) *
           (scratchCanvas.width / rect.width),

        y: (event.clientY - rect.top) *
           (scratchCanvas.height / rect.height)
    };

}


// Start scratching

scratchCanvas.addEventListener("pointerdown", function(event) {

    if (scratchFinished) return;

    isScratching = true;

    scratchCanvas.setPointerCapture(event.pointerId);

    const pos = getPosition(event);

    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 18, 0, Math.PI * 2);
    ctx.fill();

});


// Scratch movement

scratchCanvas.addEventListener("pointermove", function(event) {

    if (!isScratching || scratchFinished) return;

    const pos = getPosition(event);

    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();

    ctx.arc(pos.x, pos.y, 18, 0, Math.PI * 2);

    ctx.fill();

    checkScratchProgress();

});


// Stop scratching

scratchCanvas.addEventListener("pointerup", function() {
    isScratching = false;
});

scratchCanvas.addEventListener("pointercancel", function() {
    isScratching = false;
});


// Check how much has been scratched

function checkScratchProgress() {

    const imageData = ctx.getImageData(
        0, 0,
        scratchCanvas.width,
        scratchCanvas.height
    );

    const pixels = imageData.data;

    let transparentPixels = 0;
    let totalPixels = 0;

    for (let i = 3; i < pixels.length; i += 40) {

        totalPixels++;

        if (pixels[i] < 50) {
            transparentPixels++;
        }

    }

    const percentage =
        (transparentPixels / totalPixels) * 100;

    if (percentage > 35) {

        scratchFinished = true;

        scratchCard.classList.add("revealed");

        scratchHint.textContent =
            "♥ Surprise! You're invited! ♥";

    }

}


updateCountdown();

setInterval(updateCountdown, 1000);


// RSVP Button

const rsvpButton = document.getElementById("rsvpButton");

rsvpButton.addEventListener("click", function () {

    document.getElementById("rsvpMessage").textContent =
        "Thank you! We look forward to celebrating with you. ❤️";

    rsvpButton.textContent = "Attendance Confirmed";

    rsvpButton.disabled = true;

});