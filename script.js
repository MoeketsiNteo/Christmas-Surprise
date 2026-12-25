/* ==================================
   1. CHRISTMAS MESSAGE
================================== */

const christmasMessage = `Nxumalo!
Ndwandwe!
Mkhatjwa!
Wena waseGudu, waseGudunkomo!
Zwide kaLanga!
Nkabanhle!
Inkaba yenkosi!
Mnguni!
Dabuka nyawo zikaZulu!
Nxumalo!

To the wonderful Nxumalo Family,

May this Christmas fill your homes with love, laughter, peace and togetherness. May God bless each of you with good health, protection and endless opportunities.

Thank you for being a special family. May the coming year bring answered prayers, beautiful memories and countless blessings.

Wishing you all a blessed Christmas and a prosperous New Year!`;

document.getElementById("personal-message").textContent =
    christmasMessage;


/* ==================================
   2. SCREEN NAVIGATION
================================== */

const welcomeScreen = document.getElementById("welcome-screen");
const giftScreen = document.getElementById("gift-screen");
const messageScreen = document.getElementById("message-screen");

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Welcome screen to gift screen

document.getElementById("continue-btn").addEventListener("click", () => {

    showScreen(giftScreen);

});


/* ==================================
   3. OPEN THE CHRISTMAS GIFT
================================== */

const giftWrapper = document.getElementById("gift-wrapper");
const openGiftBtn = document.getElementById("open-gift-btn");

openGiftBtn.addEventListener("click", () => {

    if (openGiftBtn.disabled) return;

    openGiftBtn.disabled = true;
    openGiftBtn.textContent = "Unwrapping your surprise... ✨";

    giftWrapper.classList.add("opened");

    createSparkles(giftWrapper);

    setTimeout(() => {

        showScreen(messageScreen);

        createSparkles(document.querySelector(".letter-paper"));

    }, 1800);

});


/* ==================================
   4. CHRISTMAS MUSIC
================================== */

const audio = document.getElementById("christmas-audio");
const musicBtn = document.getElementById("music-btn");

musicBtn.addEventListener("click", async () => {

    if (audio.paused) {

        try {

            await audio.play();

            musicBtn.textContent = "♫ Pause Music";

        } catch (error) {

            musicBtn.textContent = "Music unavailable";

            console.error("Audio playback failed:", error);

        }

    } else {

        audio.pause();

        musicBtn.textContent = "♫ Play Christmas Music";

    }

});

audio.addEventListener("ended", () => {

    musicBtn.textContent = "♫ Play Christmas Music";

});


/* ==================================
   5. FALLING CHRISTMAS SNOW
================================== */

function createSnow() {

    const container = document.getElementById("snow-container");

    for (let i = 0; i < 45; i++) {

        const snowflake = document.createElement("div");

        snowflake.classList.add("snowflake");
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "%";

        snowflake.style.fontSize =
            (Math.random() * 10 + 8) + "px";

        snowflake.style.animationDuration =
            (Math.random() * 8 + 7) + "s";

        snowflake.style.animationDelay =
            (Math.random() * 10) + "s";

        container.appendChild(snowflake);

    }

}

createSnow();


/* ==================================
   6. MAGICAL SPARKLES
================================== */

function createSparkles(element) {

    if (!element) return;

    const symbols = ["✦", "✨", "✧", "★", "❋"];

    const rect = element.getBoundingClientRect();

    for (let i = 0; i < 45; i++) {

        const sparkle = document.createElement("span");

        sparkle.classList.add("magic-sparkle");

        sparkle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        sparkle.style.left =
            (rect.left + Math.random() * rect.width) + "px";

        sparkle.style.top =
            (rect.top + Math.random() * rect.height) + "px";

        sparkle.style.fontSize =
            (Math.random() * 18 + 10) + "px";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1800);

    }

}
