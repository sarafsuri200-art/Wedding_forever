// Envelope Opening Animation

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");

const envelopeScreen = document.getElementById("envelopeScreen");
const mainContent = document.getElementById("mainContent");
const openingFlowerShower = document.getElementById("openingFlowerShower");

openButton.addEventListener("click", function () {

    envelope.classList.add("open");

    setTimeout(function () {

        envelopeScreen.classList.add("hide");
        mainContent.classList.add("show");
        startFlowerShower(openingFlowerShower, 36);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1800);

});


// Scratch to Reveal Animation

const scratchCanvas = document.getElementById("scratchCanvas");
const scratchCard = document.querySelector(".scratch-card");
const flowerShower = document.getElementById("flowerShower");

const ctx = scratchCanvas.getContext("2d");

let isScratching = false;
let scratchFinished = false;

function startFlowerShower(container = flowerShower, count = 24) {

    if (!container) return;

    container.innerHTML = "";

    const flowers = ["🌸", "🌺", "🌼", "🌷", "💐"];

    for (let i = 0; i < count; i++) {

        const flower = document.createElement("span");

        flower.className = "falling-flower";
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.setProperty("--x", `${Math.random() * 100}%`);
        flower.style.setProperty("--size", `${14 + Math.random() * 16}px`);
        flower.style.setProperty("--duration", `${4 + Math.random() * 3}s`);
        flower.style.setProperty("--delay", `${Math.random() * 2}s`);
        flower.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);

        container.appendChild(flower);
    }
}


// Draw glitter heart

function drawGlitterHeart() {

    ctx.clearRect(0, 0, 300, 270);

    ctx.save();

    ctx.beginPath();

    ctx.moveTo(150, 238);

    ctx.bezierCurveTo(
        118, 205,
        34, 150,
        25, 86
    );

    ctx.bezierCurveTo(
        18, 42,
        72, 20,
        108, 48
    );

    ctx.bezierCurveTo(
        126, 61,
        143, 80,
        150, 96
    );

    ctx.bezierCurveTo(
        157, 80,
        174, 61,
        192, 48
    );

    ctx.bezierCurveTo(
        228, 20,
        282, 42,
        275, 86
    );

    ctx.bezierCurveTo(
        266, 150,
        182, 205,
        150, 238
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
        startFlowerShower();

    }

}

