const imagenes = [
    "images/slider1.jpg",
    "images/slider2.jpg",
    "images/slider3.jpg",
    "images/slider4.jpg",
    "images/slider5.jpg",
    "images/slider6.jpg"
];

let indice = 0;
const slider = document.getElementById("slider-img");

setInterval(() => {
    slider.style.opacity = 0;

    setTimeout(() => {
        indice = (indice + 1) % imagenes.length;
        slider.src = imagenes[indice];
        slider.style.opacity = 1;
    }, 1000);

}, 4000);
