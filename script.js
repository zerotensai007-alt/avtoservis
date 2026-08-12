const intro = document.getElementById("intro");
const introVideo = document.getElementById("introVideo");
const enterButton = document.getElementById("enterButton");

const music =
    document.getElementById("backgroundMusic");


/* =========================
   INTRO
========================= */

const alreadyEntered =
    sessionStorage.getItem("avtoUstaEntered");


function enterSite() {

    sessionStorage.setItem(
        "avtoUstaEntered",
        "true"
    );


    /* Musiqani boshlash */

    if (music) {

        music.volume = 0.45;

        music.play().catch(() => {});

    }


    /* Intro'ni yopish */

    if (intro) {

        intro.classList.add("intro-hide");

        setTimeout(() => {

            intro.remove();

        }, 1000);

    }

}


/* =========================
   INTRO FIRST VISIT
========================= */

if (alreadyEntered === "true") {

    if (intro) {

        intro.remove();

    }

    if (music) {

        music.volume = 0.45;

        music.play().catch(() => {});

    }

}


/* Birinchi kirish */

else {

    if (enterButton) {

        enterButton.addEventListener(
            "click",
            enterSite
        );

    }


    if (introVideo) {

        introVideo.addEventListener(
            "ended",
            enterSite
        );

    }

}


/* =========================
   MUSIC
========================= */

if (music) {

    const savedTime =
        sessionStorage.getItem("avtoMusicTime");


    if (savedTime) {

        music.currentTime =
            Number(savedTime);

    }


    music.addEventListener(
        "timeupdate",
        () => {

            sessionStorage.setItem(
                "avtoMusicTime",
                music.currentTime
            );

        }
    );

}const exitButton = document.getElementById("exitButton");

if (exitButton) {
    exitButton.addEventListener("click", () => {

        sessionStorage.removeItem("avtoUstaEntered");
        sessionStorage.removeItem("avtoMusicTime");

        window.location.href = "index.html";

    });
}