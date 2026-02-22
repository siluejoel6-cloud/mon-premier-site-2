const slides = document.querySelectorAll(".slide");
const buttons = document.querySelectorAll(".next");
const player = document.getElementById("player");

let current = 0;

/* Fonction pour changer slide */
function showSlide(index){
slides.forEach(slide => slide.classList.remove("active"));

slides[index].classList.add("active");

/* Change musique */
let music = slides[index].getAttribute("data-music");
player.src = music;
player.play();
}

buttons.forEach(button=>{
button.addEventListener("click",()=>{
current++;

if(current >= slides.length){
current = 0;
}

showSlide(current);
});
});

/* Lancer musique première slide */
showSlide(0);