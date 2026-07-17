// ==========================================
// Project Night Journey
// Part 1
// Scene Manager + Audio + Typewriter
// ==========================================

// ==========================================
// SCENES
// ==========================================

const scenes = {
    intro: document.getElementById("intro"),
    birthday: document.getElementById("birthday"),
    letter: document.getElementById("letter"),
    gallery: document.getElementById("gallery"),
    final: document.getElementById("final")
};
// ==========================================
// GALLARY
// ==========================================


// ==========================================
// BUTTONS
// ==========================================

const startButton = document.getElementById("startJourney");
const birthdayButton = document.getElementById("continueJourney");
const letterButton = document.getElementById("continueToGallery");
const finalButton = document.getElementById("continueToFinal");

// ==========================================
// LETTER ELEMENTS
// ==========================================

const typedLetter = document.getElementById("typedLetter");
const signature = document.getElementById("signature");
const galleryImage = document.getElementById("galleryImage");
const galleryVideo = document.getElementById("galleryVideo");
const galleryCaption = document.getElementById("galleryCaption");

// ==========================================
// LETTER CONTENT
// ==========================================

const letterText = `Dear Anu,

Happy Birthday ❤️

Today is all about celebrating the most beautiful person I know.

Thank you for every smile,
every laugh,
every conversation,
and every memory that we've shared together.

No matter where life takes us,
I hope this little journey reminds you
how incredibly special you are to me.

May this year bring you endless happiness,
good health,
new adventures,
and dreams that come true.

Keep smiling,
because your smile has always been my favourite view.

Happy Birthday once again.

With all my love,

`;

// ==========================================
// GALLERY DATA
// ==========================================

const galleryItems = [];

for(let i = 1; i <= 26; i++){

    galleryItems.push({
        type: "image",
        src: `assets/images/${i}.jpeg`
    });

}

galleryItems.push({
    type: "video",
    src: "assets/images/27.mp4"
});

galleryItems.push({
    type: "video",
    src: "assets/images/28.mp4"
});

// ==========================================
// AUDIO
// ==========================================

const bgMusic = new Audio("assets/audio/background.mp3");
const trainSound = new Audio("assets/audio/train.mp3");
const paperSound = new Audio("assets/audio/paper.mp3");
const typeSound = new Audio("assets/audio/type.mp3");
const sparkleSound = new Audio("assets/audio/sparkle.mp3");

// ==========================================
// AUDIO SETTINGS
// ==========================================

bgMusic.loop = true;
bgMusic.volume = 0.35;

trainSound.volume = 0.25;
paperSound.volume = 0.6;
typeSound.volume = 0.18;
sparkleSound.volume = 0.3;

// ==========================================
// AUDIO UNLOCK
// ==========================================

let audioUnlocked = false;

document.addEventListener("pointerdown", () => {

    if (audioUnlocked) return;

    audioUnlocked = true;

    bgMusic.play()
        .then(() => {

            bgMusic.pause();
            bgMusic.currentTime = 0;

        })
        .catch(() => {});

}, { once: true });

// ==========================================
// INTRO ANIMATION
// ==========================================

gsap.from(".intro-content", {

    duration:1.5,
    opacity:0,
    y:60,
    ease:"power3.out"

});

// ==========================================
// SCENE SWITCH
// ==========================================

function switchScene(currentScene,nextScene){

    trainSound.pause();
    trainSound.currentTime=0;
    trainSound.volume=0.25;

    trainSound.play().catch(()=>{});

    const tl=gsap.timeline();

    tl.to(currentScene,{

        duration:1,
        opacity:0,
        y:-80,
        ease:"power2.inOut"

    });

    tl.call(()=>{

        currentScene.classList.remove("active");

        gsap.set(currentScene,{
            clearProps:"all"
        });

        nextScene.classList.add("active");

    });

    tl.from(nextScene,{

        duration:0.8,
        opacity:0,
        y:80,
        ease:"power3.out"

    });

    tl.to(trainSound,{

        volume:0,
        duration:1,

        onComplete:()=>{

            trainSound.pause();
            trainSound.currentTime=0;
            trainSound.volume=0.25;

        }

    });

    return tl;

}

// ==========================================
// TYPEWRITER
// ==========================================

function typeLetter(){

    typedLetter.textContent="";
    signature.textContent="";
    signature.style.opacity=0;

    gsap.set(letterButton,{
        opacity:0,
        y:20,
        pointerEvents:"none"
    });

    let paperTimeout;

paperSound.currentTime = 0;
paperSound.play().catch(() => {});

clearTimeout(paperTimeout);

paperTimeout = setTimeout(() => {
    paperSound.pause();
    paperSound.currentTime = 0;
}, 2500);
    setTimeout(()=>{

        let index=0;

        const typing=setInterval(()=>{

            typedLetter.textContent += letterText.charAt(index);

            typeSound.currentTime=0;

            typeSound.playbackRate=
                0.92 + Math.random()*0.15;

            typeSound.play().catch(()=>{});

            index++;

            if(index>=letterText.length){

                clearInterval(typing);

                signature.textContent="Jaana ❤️";

                sparkleSound.currentTime=0;
                sparkleSound.play().catch(()=>{});

                gsap.to(signature,{

                    opacity:1,
                    duration:1

                });

                gsap.to(letterButton,{

                    opacity:1,
                    y:0,
                    duration:0.8,
                    delay:0.6,
                    pointerEvents:"auto"

                });

            }

        },45);

    },800);

}
// ==========================================
// PART 2
// Scene Events & Cinematic Animations
// ==========================================

// ------------------------------------------
// INTRO → BIRTHDAY
// ------------------------------------------

startButton.addEventListener("click", () => {

    bgMusic.play().catch(() => {});

    startButton.disabled = true;

    const tl = switchScene(
        scenes.intro,
        scenes.birthday
    );

    tl.from(".station-tag", {

        duration:0.5,
        opacity:0,
        y:20

    });

    tl.from(".birthday-title", {

        duration:0.7,
        opacity:0,
        y:40

    });

    tl.from(".birthday-name", {

        duration:0.7,
        opacity:0,
        scale:.85

    }, "-=0.35");

    tl.from(".birthday-message", {

        duration:.7,
        opacity:0,
        y:25

    }, "-=0.35");

    tl.fromTo(

        birthdayButton,

        {
            opacity:0,
            y:20
        },

        {
            opacity:1,
            y:0,
            duration:.6,
            ease:"power2.out"
        },

        "-=0.2"

    );

});

// ------------------------------------------
// BIRTHDAY → LETTER
// ------------------------------------------

birthdayButton.addEventListener("click", () => {

    birthdayButton.disabled = true;

    const tl = switchScene(
        scenes.birthday,
        scenes.letter
    );

    // Heading appears

    tl.from(".letter-heading", {

        duration:.7,
        opacity:0,
        y:25

    });

    // Folded paper rises

    tl.from(".letter-paper", {

        duration:.9,
        y:220,
        opacity:0,
        scale:.75,
        rotationX:-70,
        transformOrigin:"bottom center",
        ease:"power3.out"

    }, "-=0.2");

    // Paper unfolds

    tl.to(".letter-paper", {

        duration:.9,
        rotationX:0,
        scale:1,
        ease:"back.out(1.5)"

    });

    // Start typing

    tl.call(() => {

        typeLetter();

    });

});

// ------------------------------------------
// LETTER → GALLERY
// ------------------------------------------

letterButton.addEventListener("click", () => {

    switchScene(
        scenes.letter,
        scenes.gallery
    );

    currentMedia = 0;

    playGallery();

});

finalButton.addEventListener("click", () => {

    switchScene(
        scenes.gallery,
        scenes.final
    );

});

let currentMedia = 0;

function playGallery() {

    if (currentMedia >= galleryItems.length) {

        gsap.to(finalButton, {
            opacity: 1,
            duration: 0.8
        });

        return;
    }

    const item = galleryItems[currentMedia];

    galleryImage.style.display = "none";
    galleryVideo.style.display = "none";

    if (item.type === "image") {

        galleryImage.src = item.src;
        galleryImage.style.display = "block";

        if (galleryCaption) {
            galleryCaption.textContent = item.caption || "";
        }

        gsap.fromTo(
            galleryImage,
            {
                opacity: 0,
                scale: 0.9
            },
            {
                opacity: 1,
                scale: 1,
                duration: 0.8
            }
        );

        currentMedia++;

        setTimeout(playGallery, 2500);

    } else {

        galleryVideo.src = item.src;
        galleryVideo.style.display = "block";

        galleryVideo.play();

        galleryVideo.onended = () => {

            currentMedia++;

            playGallery();

        };

    }

}

// ==========================================
// GALLERY PLAYER
// ==========================================

// ==========================================
// SMALL AMBIENT ANIMATIONS
// ==========================================

// Moon glow

gsap.to(".moon",{

    opacity:.22,

    duration:3,

    repeat:-1,

    yoyo:true,

    ease:"sine.inOut"

});

// Stars twinkle

gsap.to(".stars",{

    opacity:.25,

    duration:4,

    repeat:-1,

    yoyo:true,

    ease:"sine.inOut"

});
// ==========================================
// PART 3
// Final Utilities & Gallery Ready
// ==========================================

// ------------------------------------------
// FLOATING MOON ANIMATION
// ------------------------------------------

gsap.to(".moon",{

    y:-12,

    duration:5,

    repeat:-1,

    yoyo:true,

    ease:"sine.inOut"

});

// ------------------------------------------
// STARS TWINKLE
// ------------------------------------------

gsap.to(".stars",{

    opacity:.40,

    duration:4,

    repeat:-1,

    yoyo:true,

    ease:"sine.inOut"

});

// ------------------------------------------
// BUTTON HOVER ANIMATION
// ------------------------------------------

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        gsap.to(button,{

            scale:1.05,
            duration:.25,
            ease:"power2.out"

        });

    });

    button.addEventListener("mouseleave",()=>{

        gsap.to(button,{

            scale:1,
            duration:.25,
            ease:"power2.out"

        });

    });

});

// ------------------------------------------
// PRELOAD AUDIO
// ------------------------------------------

[
    bgMusic,
    trainSound,
    paperSound,
    typeSound,
    sparkleSound
].forEach(audio=>{

    audio.preload="auto";

});

// ------------------------------------------
// PRELOAD IMAGES (Future Gallery)
// ------------------------------------------

galleryItems.forEach(item => {

    if (item.type === "image") {

        const img = new Image();
        img.src = item.src;

    }

});

galleryImages.forEach(src=>{

    const img=new Image();
    img.src=src;

});

// ------------------------------------------
// KEYBOARD SHORTCUTS (Optional)
// ------------------------------------------

document.addEventListener("keydown",(e)=>{

    // Press M to mute/unmute music

    if(e.key.toLowerCase()==="m"){

        bgMusic.muted=!bgMusic.muted;

    }

});

// ------------------------------------------
// PAGE VISIBILITY
// ------------------------------------------

document.addEventListener("visibilitychange",()=>{

    if(document.hidden){

        bgMusic.pause();

    }else{

        bgMusic.play().catch(()=>{});

    }

});

// ------------------------------------------
// END
// ------------------------------------------

console.log(
"%cProject Night Journey Ready 🌙",
"color:#FFD369;font-size:16px;font-weight:bold;"
);
