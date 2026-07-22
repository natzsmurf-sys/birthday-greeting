console.log("cake.js loaded");


document.addEventListener("DOMContentLoaded", () => {


    /* ==========================
       ELEMENTS
    ========================== */

    const cakeContainer =
        document.querySelector(".cake-container");


    const candleBtn =
        document.getElementById("candleBtn");


    const wishText =
        document.getElementById("wishText");


    const blowText =
        document.getElementById("blowText");


    const envelope =
        document.getElementById("envelope");


    const envelopeBtn =
        document.getElementById("envelopeBtn");


    const letter =
        document.getElementById("letter");


    const cakeScene =
        document.getElementById("cakeScene");


    const introScene =
        document.getElementById("introScene");


    const cardsScene =
        document.getElementById("cardsScene");


    /* ==========================
       STATE
    ========================== */

    let candleBlown = false;

    let envelopeOpened = false;

    let letterClicked = false;


    /* ==========================
       START THE WISH SEQUENCE
       (exposed globally so it can
       be triggered by gift.js the
       moment the cake scene is
       actually revealed — not on
       page load. Previously these
       timers started counting the
       instant the page loaded, so
       if she lingered on the gift
       scene before tapping it, the
       delay would already be over
       by the time the cake
       appeared and the text would
       show up instantly)
    ========================== */

    function startWishSequence(){

        setTimeout(() => {

            wishText.classList.add("show");

        }, 4200);


        setTimeout(() => {

            blowText.classList.add("show");

        }, 6900);

    }


    window.startWishSequence = startWishSequence;


    /* ==========================
       BLOW THE CANDLE
    ========================== */

    candleBtn.addEventListener("click", () => {


        if(candleBlown) return;


        candleBlown = true;


        console.log("Candle blown");


        /* Animate flame disappearing */

        cakeContainer.classList.add("flameOut");


        /* Disable candle */

        candleBtn.style.pointerEvents =
            "none";


        /* Wait for flame animation, then
           reveal the envelope coming out
           of the cake */

        setTimeout(() => {


            /* Hide instruction */

            wishText.style.opacity =
                "0";


            /* Reveal envelope */

            envelope.classList.add("show");


            /* Enable envelope click once
               its reveal animation finishes */

            setTimeout(() => {

                envelopeBtn.classList.add("show");

            },900);


        },600);

    });


    /* ==========================
       OPEN ENVELOPE
       (flap opens, letter rises)
    ========================== */

    envelopeBtn.addEventListener("click", () => {


        if(envelopeOpened) return;


        envelopeOpened = true;


        console.log("Envelope opened");


        /* Open the flap */

        envelope.classList.add("open");


        /* Disable further envelope clicks */

        envelopeBtn.classList.remove("show");

        envelopeBtn.style.pointerEvents =
            "none";


        /* Let the flap finish opening,
           then reveal the letter rising
           out of the envelope. The
           letter image is the click
           target itself — pointer-events
           and cursor are enabled by the
           "show" class in cake.css, so
           the hitbox always matches
           exactly what is visible */

        setTimeout(() => {

            letter.classList.add("show");

        },500);

    });


    /* ==========================
       CLICK THE LETTER
       (continues into the intro
       and message cards)
    ========================== */

    letter.addEventListener("click", () => {


        if(letterClicked) return;


        letterClicked = true;


        console.log("Letter clicked — opening scene");


        /* Switch from background music
           to the letter music */

        if(window.startLetterMusic){

            window.startLetterMusic();

        }


        /* Hide cake */

        cakeScene.classList.remove("show");


        /* Show intro scene */

        setTimeout(() => {

            introScene.classList.add("show");

        },700);


        /* Hide intro scene */

        setTimeout(() => {

            introScene.classList.remove("show");

        },3200);


        /* Show message cards */

        setTimeout(() => {

            cardsScene.classList.add("show");

        },4300);

    });


});