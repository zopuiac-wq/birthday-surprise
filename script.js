const photos = [
"photo1.jpg",
"photo2.jpg",
"photo3.jpg",
"photo4.jpg",
"photo5.jpg",
"photo6.jpg"
];

const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const slideshow = document.getElementById("slideshow");
const ending = document.getElementById("ending");
const slide = document.getElementById("slide");

startBtn.onclick = ()=>{

intro.classList.add("hidden");
slideshow.classList.remove("hidden");

let i=0;

slide.src=photos[i];

const interval=setInterval(()=>{

i++;

if(i>=photos.length){

clearInterval(interval);

slideshow.classList.add("hidden");
ending.classList.remove("hidden");

return;

}

slide.src=photos[i];

},3000);

}
