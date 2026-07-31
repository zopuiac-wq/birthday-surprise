const photos = [
    "photo1.jpeg",
    "photo2.jpeg",
    "photo3.jpeg",
    "photo4.jpeg",
    "photo5.jpeg",
    "photo6.jpeg",
    "photo7.jpeg"
];

const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");
const slideshow = document.getElementById("slideshow");
const ending = document.getElementById("ending");
const photo = document.getElementById("photo");

let current = 0;

startBtn.addEventListener("click", () => {

    welcome.style.display = "none";
    slideshow.style.display = "flex";

    photo.src = photos[current];

    const timer = setInterval(() => {

        current++;

        if (current >= photos.length) {

            clearInterval(timer);

            slideshow.style.display = "none";
            ending.style.display = "flex";

            if (typeof confetti === "function") {
                confetti({
                    particleCount: 250,
                    spread: 180,
                    origin: { y: 0.6 }
                });
            }

            return;
        }

        photo.src = photos[current];

    }, 3000);

});
