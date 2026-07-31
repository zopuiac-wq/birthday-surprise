const photos = [
    "photo1.jpg",
    "photo2.jpg",
    "photo3.jpg",
    "photo4.jpg",
    "photo5.jpg",
    "photo6.jpg",
    "photo7.jpg"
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

    const slideShow = setInterval(() => {

        current++;

        if (current >= photos.length) {

            clearInterval(slideShow);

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
