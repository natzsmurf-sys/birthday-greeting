// ======================================
// GIFT SCENE
// ======================================

const gift = document.getElementById("gift");

const giftScene = document.getElementById("giftScene");

const cakeScene = document.getElementById("cakeScene");

const balloons = document.querySelector(".balloons");

gift.addEventListener("click", openGift);

function openGift(){

    // Prevent multiple clicks
    gift.style.pointerEvents = "none";

    // Play animation
    gift.classList.add("opening");

    // Confetti — celebratory but not
    // so high it flies off-screen
    // (origin.y: 0 is the very top
    // of the screen, 1 is the
    // bottom — 0.55 keeps it in the
    // upper-middle area)

    confetti({

        particleCount:200,

        spread:100,

        startVelocity:42,

        origin:{ y:0.55 }

    });

    // Fade gift scene
    setTimeout(()=>{

        giftScene.style.opacity="0";

    },700);

    // Hide gift scene
    setTimeout(()=>{

        giftScene.style.display="none";

    },1500);

    // Show cake scene, and let the
    // balloons rise up once alongside
    // the cake, with confetti falling
    // from the top to celebrate the
    // reveal

    setTimeout(()=>{

        cakeScene.classList.add("show");

        balloons.classList.add("rise");

        fallingConfetti();

        // "Make a wish" / "Blow the
        // candle" now start counting
        // from this moment — the actual
        // cake reveal — instead of from
        // page load

        if(window.startWishSequence){

            window.startWishSequence();

        }

    },1500);

}


// ======================================
// FALLING CONFETTI
// (rains down from the top of the
// screen over ~2 seconds, rather
// than exploding outward from a
// single point)
// ======================================

function fallingConfetti(){

    const duration = 2000;

    const end = Date.now() + duration;

    (function frame(){

        try{

            confetti({

                particleCount:4,

                angle:90,

                spread:70,

                startVelocity:22,

                gravity:0.9,

                scalar:0.9,

                ticks:300,

                origin:{
                    x:Math.random(),
                    y:0
                }

            });

        }catch(err){

            console.error("Falling confetti frame failed:", err);

        }

        if(Date.now() < end){

            requestAnimationFrame(frame);

        }

    })();

}