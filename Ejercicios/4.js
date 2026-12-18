let cancion = ["mi", "barba", "tiene", "tres", "pelos"]
const $fraseCancionSacar = document.getElementById("fraseCancionSacar");

$fraseCancionSacar.textContent = cancion.join(" ");

console.log($fraseCancionSacar);

const $botonSacarCancion = document.getElementById("botonSacarCancion");
const $inputCancion = document.getElementById("inputCancion");

$botonSacarCancion.addEventListener("click", function () {
    let palabraIngresada = $inputCancion.value;
    let posicion = cancion.indexOf(palabraIngresada);

    if (posicion !== -1) {
        cancion.splice(posicion, 1);
        $fraseCancionSacar.textContent = cancion.join(" ");
    } else {
        alert("Esa palabra no está en la canción")
    }

    $inputCancion.value = "";
});