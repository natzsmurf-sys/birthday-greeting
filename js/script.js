console.log("Birthday Greeting Loaded");


// ======================================
// FORCE FRESH STATE ON BACK/FORWARD
// NAVIGATION
// (some browsers restore the exact
// DOM state — including classes like
// "show" already applied — when you
// navigate back to the page. That's
// what was causing "Make a wish" /
// "Blow the candle" to sometimes
// already be visible immediately.
// Forcing a real reload guarantees
// every timer and animation starts
// clean.)
// ======================================

window.addEventListener("pageshow", (event) => {

    if(event.persisted){

        window.location.reload();

    }

});


document.addEventListener("DOMContentLoaded", () => {


    /* ==========================
       SPARKLES
       (generated on load instead
       of hand-placed at fixed
       percentages, so they always
       fill the screen whether
       it's opened on a phone or
       a laptop. Count is tuned
       for phone screens first —
       laptops will look slightly
       sparser per square inch,
       which is the intended
       trade-off)
    ========================== */

    const sparkles =
        document.querySelector(".sparkles");

    if(sparkles){

        const types = ["star", "diamond", "dot"];

        const count = 42;

        for(let i = 0; i < count; i++){

            const type =
                types[Math.floor(Math.random() * types.length)];

            const el =
                document.createElement("div");

            el.className = type;

            el.style.top =
                (Math.random() * 100) + "%";

            el.style.left =
                (Math.random() * 100) + "%";

            el.style.animationDelay =
                (Math.random() * 4) + "s";

            sparkles.appendChild(el);

        }

    }


    /* ==========================
       "HAPPY BIRTHDAY" LETTER
       REVEAL
       (each letter fades/slides
       in individually instead of
       the whole title animating
       continuously — one-time
       reveal only, nothing left
       running afterward)
    ========================== */

    const titleEl =
        document.getElementById("cakeTitle");

    if(titleEl){

        const text =
            titleEl.textContent.trim();

        titleEl.textContent = "";

        const startDelay = 1.8;

        const stagger = 0.045;

        [...text].forEach((char, i) => {

            if(char === " "){

                titleEl.appendChild(
                    document.createTextNode(" ")
                );

            }else{

                const span =
                    document.createElement("span");

                span.textContent = char;

                span.style.animationDelay =
                    (startDelay + i * stagger) + "s";

                titleEl.appendChild(span);

            }

        });

    }


    /* ==========================
       DEFENSIVE RESET
       (in case "show" classes
       ever linger from a prior
       state, make sure the wish
       instructions always start
       hidden)
    ========================== */

    const wishText =
        document.getElementById("wishText");

    const blowText =
        document.getElementById("blowText");

    if(wishText){

        wishText.classList.remove("show");

        wishText.style.opacity = "";

    }

    if(blowText){

        blowText.classList.remove("show");

    }

});console.log("Birthday Greeting Loaded");


// ======================================
// FORCE FRESH STATE ON BACK/FORWARD
// NAVIGATION
// (some browsers restore the exact
// DOM state — including classes like
// "show" already applied — when you
// navigate back to the page. That's
// what was causing "Make a wish" /
// "Blow the candle" to sometimes
// already be visible immediately.
// Forcing a real reload guarantees
// every timer and animation starts
// clean.)
// ======================================

window.addEventListener("pageshow", (event) => {

    if(event.persisted){

        window.location.reload();

    }

});


document.addEventListener("DOMContentLoaded", () => {


    /* ==========================
       SPARKLES
       (generated on load instead
       of hand-placed at fixed
       percentages, so they always
       fill the screen whether
       it's opened on a phone or
       a laptop. Count is tuned
       for phone screens first —
       laptops will look slightly
       sparser per square inch,
       which is the intended
       trade-off)
    ========================== */

    const sparkles =
        document.querySelector(".sparkles");

    if(sparkles){

        // Weighted so dots (clearly round)
        // and stars show up more often
        // than diamonds, which read as
        // "square" at small sizes

        const types = [
            "star", "star",
            "dot", "dot", "dot",
            "diamond"
        ];

        const count = 22;


        // Keeps sparkles out of the
        // center of the screen, where
        // the cake/cards/gift content
        // lives — up to 8 attempts to
        // land outside that zone

        function randomOutsideCenter(){

            let x, y, attempts = 0;

            do{

                x = Math.random() * 100;

                y = Math.random() * 100;

                attempts++;

            }while(
                x > 22 && x < 78 &&
                y > 20 && y < 80 &&
                attempts < 8
            );

            return { x, y };

        }


        for(let i = 0; i < count; i++){

            const type =
                types[Math.floor(Math.random() * types.length)];

            const el =
                document.createElement("div");

            el.className = type;

            const pos = randomOutsideCenter();

            el.style.top = pos.y + "%";

            el.style.left = pos.x + "%";

            el.style.animationDelay =
                (Math.random() * 4) + "s";

            sparkles.appendChild(el);

        }

    }


    /* ==========================
       "HAPPY BIRTHDAY" LETTER
       REVEAL
       (each letter fades/slides
       in individually instead of
       the whole title animating
       continuously — one-time
       reveal only, nothing left
       running afterward)
    ========================== */

    const titleEl =
        document.getElementById("cakeTitle");

    if(titleEl){

        const text =
            titleEl.textContent.trim();

        titleEl.textContent = "";

        const startDelay = 1.8;

        const stagger = 0.045;

        [...text].forEach((char, i) => {

            if(char === " "){

                titleEl.appendChild(
                    document.createTextNode(" ")
                );

            }else{

                const span =
                    document.createElement("span");

                span.textContent = char;

                span.style.animationDelay =
                    (startDelay + i * stagger) + "s";

                titleEl.appendChild(span);

            }

        });

    }


    /* ==========================
       DEFENSIVE RESET
       (in case "show" classes
       ever linger from a prior
       state, make sure the wish
       instructions always start
       hidden)
    ========================== */

    const wishText =
        document.getElementById("wishText");

    const blowText =
        document.getElementById("blowText");

    if(wishText){

        wishText.classList.remove("show");

        wishText.style.opacity = "";

    }

    if(blowText){

        blowText.classList.remove("show");

    }

});