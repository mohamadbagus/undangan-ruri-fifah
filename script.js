
// ==========================================
// PINK LOVE EDITION V4.2
// ==========================================

const $ = id => document.getElementById(id);


// ==========================================
// 1. NAMA TAMU OTOMATIS
// ==========================================

const params = new URLSearchParams(
    window.location.search
);

const guestName = (params.get("to") || "")
    .trim()
    .slice(0, 80);

if (guestName) {

    $("guestName").textContent = guestName;

    $("gameGuest").textContent =
        "Hai, " + guestName + "!";

}


// ==========================================
// 2. BUKA UNDANGAN
// ==========================================

$("undangan").hidden = true;

$("openButton").addEventListener(
    "click",
    function (event) {

        event.preventDefault();

        $("cover").hidden = true;

        $("undangan").hidden = false;

        $("musicControl").hidden = false;

        window.scrollTo(0, 0);

    }
);


// ==========================================
// 3. BACKGROUND LOVE BERGERAK
// ==========================================

const floatingHearts = $("floatingHearts");

for (let i = 0; i < 20; i++) {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent = "♥";

    heart.style.setProperty(
        "--left",
        Math.random() * 100 + "%"
    );

    heart.style.setProperty(
        "--size",
        12 + Math.random() * 30 + "px"
    );

    heart.style.setProperty(
        "--duration",
        9 + Math.random() * 10 + "s"
    );

    heart.style.setProperty(
        "--delay",
        -Math.random() * 15 + "s"
    );

    heart.style.setProperty(
        "--drift",
        Math.random() * 100 - 50 + "px"
    );

    floatingHearts.appendChild(heart);

}


// ==========================================
// 4. ANIMASI SCROLL
// ==========================================

if ("IntersectionObserver" in window) {

    document.body.classList.add("js-ready");

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    document.querySelectorAll(".reveal")
        .forEach(function (element) {

            observer.observe(element);

        });

}


// ==========================================
// 5. PENANGANAN FOTO
// ==========================================

document.querySelectorAll(".photo img")
    .forEach(function (image) {

        function handleError() {

            image.hidden = true;

            const parent = image.closest("button");

            if (parent) {

                parent.disabled = true;

            }

        }

        image.addEventListener("error", handleError);

        if (image.complete && image.naturalWidth === 0) {

            handleError();

        }

    });


// ==========================================
// 6. KLIK DAN PERBESAR FOTO
// ==========================================

const photoDialog = $("photoDialog");

document.querySelectorAll(".polaroid")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            const image = button.querySelector("img");

            if (!image || image.naturalWidth === 0) {

                return;

            }

            $("largePhoto").src = image.src;

            $("largePhoto").alt = image.alt;

            photoDialog.showModal();

        });

    });

$("closePhoto").addEventListener("click", function () {

    photoDialog.close();

});

photoDialog.addEventListener("click", function (event) {

    if (event.target === photoDialog) {

        photoDialog.close();

    }

});


// ==========================================
// 7. GAME TEBAK CINTA
// ==========================================

const answerButtons =
    document.querySelectorAll(".answer-button");

let gameFinished = false;

answerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (gameFinished) return;

        gameFinished = true;

        const result = $("gameResult");

        result.hidden = false;

        answerButtons.forEach(function (item) {

            item.disabled = true;

        });

        createCelebration(button);

    });

});


// ==========================================
// 8. EFEK LOVE KEJUTAN
// ==========================================

function createCelebration(button) {

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        return;

    }

    const rect = button.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;

    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 28; i++) {

        const heart = document.createElement("span");

        heart.className = "celebration-heart";

        heart.textContent = "♥";

        heart.setAttribute("aria-hidden", "true");

        heart.style.left = centerX + "px";

        heart.style.top = centerY + "px";

        heart.style.setProperty(

            "--x",

            Math.random() * 350 - 175 + "px"

        );

        heart.style.setProperty(

            "--y",

            Math.random() * 350 - 200 + "px"

        );

        document.body.appendChild(heart);

        setTimeout(function () {

            heart.remove();

        }, 1300);

    }

}


// ==========================================
// 9. RESET GAME
// ==========================================

$("resetGame").addEventListener("click", function () {

    gameFinished = false;

    $("gameResult").hidden = true;

    answerButtons.forEach(function (button) {

        button.disabled = false;

    });

    answerButtons[0].focus();

});


// ==========================================
// 10. KONTROL MUSIK
// ==========================================

const music = $("weddingMusic");

music.volume = 0.5;

// Musik otomatis saat membuka undangan
$("openButton").addEventListener("click", function () {

    music.play().catch(function (error) {
        console.log("Musik gagal diputar:", error);
    });

}, { capture: true });

$("musicButton").addEventListener(

    "click",

    async function () {

        if (music.paused) {

            try {

                await music.play();

                $("musicStatus").textContent = "";

            } catch (error) {

                $("musicStatus").textContent =
                    "File musik belum tersedia.";

            }

        } else {

            music.pause();

        }

    }

);

music.addEventListener("play", function () {

    $("musicButton").textContent = "Ⅱ";

    $("musicButton").setAttribute(
        "aria-label",
        "Jeda musik"
    );

    $("musicButton").classList.add("music-playing");

});

music.addEventListener("pause", function () {

    $("musicButton").textContent = "♫";

    $("musicButton").setAttribute(
        "aria-label",
        "Putar musik"
    );

    $("musicButton").classList.remove("music-playing");

});



