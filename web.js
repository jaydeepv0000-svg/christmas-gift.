/* =================================
   ELEMENTS
================================= */

const giftButton = document.getElementById("gift-button");

const welcomePage = document.getElementById("welcome-page");
const surprisePage = document.getElementById("surprise-page");
const letterPage = document.getElementById("letter-page");

const letterButton = document.getElementById("letter-button");

const envelope = document.getElementById("envelope");

const backMessage = document.getElementById("back-message");
const backButton = document.getElementById("back-button");

const music = document.getElementById("christmas-music");

const snowContainer = document.getElementById("snow-container");

const catImage = document.getElementById("cat-image");
const catFallback = document.getElementById("cat-fallback");


/* =================================
   SNOW ANIMATION
================================= */

function createSnow() {

    const totalSnowflakes = 75;

    for (let i = 0; i < totalSnowflakes; i++) {

        const snow = document.createElement("span");

        snow.className = "snowflake";

        const size = Math.random() * 4 + 2;

        snow.style.width = size + "px";
        snow.style.height = size + "px";

        snow.style.left = Math.random() * 100 + "%";

        snow.style.animationDuration =
            (Math.random() * 8 + 6) + "s";

        snow.style.animationDelay =
            (Math.random() * -14) + "s";

        snowContainer.appendChild(snow);
    }
}

createSnow();


/* =================================
   CAT IMAGE FALLBACK
================================= */

catImage.addEventListener("error", () => {

    catImage.style.display = "none";

    catFallback.style.display = "block";

});


/* =================================
   PAGE TRANSITION
================================= */

function showPage(page) {

    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    page.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =================================
   PAPER RUSTLING SOUND
   Generated using Web Audio API
================================= */

let audioContext;

function playPaperSound() {

    try {

        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        if (!audioContext) {
            audioContext = new AudioContext();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const duration = 1.1;

        const buffer = audioContext.createBuffer(
            1,
            audioContext.sampleRate * duration,
            audioContext.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let i = 0; i < data.length; i++) {

            const fade = 1 - (i / data.length);

            data[i] =
                (Math.random() * 2 - 1) * fade;
        }

        const source = audioContext.createBufferSource();

        source.buffer = buffer;

        const filter = audioContext.createBiquadFilter();

        filter.type = "bandpass";
        filter.frequency.value = 1800;
        filter.Q.value = 0.6;

        const gain = audioContext.createGain();

        gain.gain.setValueAtTime(
            0.0001,
            audioContext.currentTime
        );

        gain.gain.linearRampToValueAtTime(
            0.18,
            audioContext.currentTime + 0.1
        );

        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            audioContext.currentTime + duration
        );

        source.connect(filter);
        filter.connect(gain);
        gain.connect(audioContext.destination);

        source.start();

    } catch (error) {

        console.log("Paper sound unavailable:", error);

    }
}


/* =================================
   FIRST PAGE: OPEN GIFT
================================= */

let giftOpened = false;

giftButton.addEventListener("click", async () => {

    if (giftOpened) return;

    giftOpened = true;

    giftButton.style.animation = "none";

    giftButton.style.transform = "scale(1.2)";

    giftButton.style.opacity = "0";

    // Start Christmas music after user interaction
    try {

        music.volume = 0.35;

        await music.play();

    } catch (error) {

        console.log("Music could not autoplay:", error);

    }

    setTimeout(() => {

        showPage(surprisePage);

        letterButton.classList.remove("hidden");

    }, 650);

});


/* =================================
   SECOND PAGE: SHOW LETTER
================================= */

let letterOpened = false;

letterButton.addEventListener("click", () => {

    if (letterOpened) return;

    letterOpened = true;

    showPage(letterPage);

    // Play paper unwrapping sound
    playPaperSound();

    // Open envelope after a short pause
    setTimeout(() => {

        envelope.classList.add("open");

    }, 300);

    // Show final message after 10 seconds
    setTimeout(() => {

        backMessage.classList.remove("hidden");

        backButton.classList.remove("hidden");

    }, 10000);

});


/* =================================
   BACK BUTTON
================================= */

backButton.addEventListener("click", () => {

    music.pause();

    music.currentTime = 0;

    envelope.classList.remove("open");

    backMessage.classList.add("hidden");

    backButton.classList.add("hidden");

    letterButton.classList.add("hidden");

    letterOpened = false;
    giftOpened = false;

    giftButton.style.animation = "";
    giftButton.style.transform = "";
    giftButton.style.opacity = "";

    showPage(welcomePage);

});
