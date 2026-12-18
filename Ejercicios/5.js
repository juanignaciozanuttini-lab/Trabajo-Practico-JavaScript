const $seccion = document.getElementById("seccion-noche");
const $tema = document.querySelector(".tema");
const $noche = document.querySelector(".noche");
const $murcielago = document.getElementById("img-murcielago");


$noche.addEventListener("mouseenter", function () {
    $seccion.style.backgroundColor = "darkblue";
    $murcielago.classList.toggle("no-mostrar");
});


$noche.addEventListener("mouseleave", function () {
    $seccion.style.backgroundColor = "white";
    $murcielago.classList.toggle("no-mostrar");
});