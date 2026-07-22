// ======================================
// MUSIC
// ======================================

const bgMusic = new Audio("music/happy-birthday.mp3");

bgMusic.loop = true;

bgMusic.volume = 0.6;


const letterMusic = new Audio("music/letter-music.mp3");

letterMusic.loop = true;

letterMusic.volume = 0.6;


let letterMusicStarted = false;


/* ==========================
   START BACKGROUND MUSIC
   (called as soon as the page
   loads — this is "the gift
   scene", the first thing she
   sees right after scanning
   the QR code)

   NOTE: phones (and most
   desktop browsers) block
   audio from autoplaying with
   sound until the visitor has
   actually interacted with the
   page at least once — there's
   no reliable way around this.
   So this tries to play
   immediately, and if that's
   blocked, it falls back to
   starting on the very first
   tap/click anywhere on the
   page instead. In practice
   that first tap is almost
   always the tap on the gift
   itself, so the music still
   starts right as the gift
   scene begins.
========================== */

function tryStartBgMusic(){

    const playPromise = bgMusic.play();

    if(playPromise !== undefined){

        playPromise.catch(() => {

            const startOnInteraction = () => {

                bgMusic.play().catch(() => {});

                document.removeEventListener(
                    "click", startOnInteraction
                );

                document.removeEventListener(
                    "touchstart", startOnInteraction
                );

            };

            document.addEventListener(
                "click", startOnInteraction, { once:true }
            );

            document.addEventListener(
                "touchstart", startOnInteraction, { once:true }
            );

        });

    }

}


document.addEventListener("DOMContentLoaded", tryStartBgMusic);


/* ==========================
   SWITCH TO LETTER MUSIC
   (called from cake.js the
   moment the letter is clicked)
========================== */

function startLetterMusic(){

    if(letterMusicStarted) return;

    letterMusicStarted = true;

    bgMusic.pause();

    letterMusic.currentTime = 0;

    letterMusic.play().catch(() => {});

}


// Exposed globally so cake.js can
// call it when the letter is clicked

window.startLetterMusic = startLetterMusic;