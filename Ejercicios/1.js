const $botonDefinicion = document.getElementById("botonDefinicion");
const $recuadroCeleste = document.getElementById("recuadroCeleste");
const $inputPalabra = document.getElementById("palabra");


let diccionario = [{
    palabra: "peregrino",
    definicion: "Persona Que anda o viaja por tierras extrañas que presentan dificultades.",
}, {
    palabra: "berenjena",
    definicion: "planta de fruto comestible, generalmente anual, del género Solanum dentro de la familia de las solanáceas",
}, {
    palabra: "bucle",
    definicion: "secuencia de instrucciones de código que se ejecuta repetidas veces.//Curva en forma de rizo que se forma en determinadas cosas. ",
}, {
    palabra: "estetoscopio",
    definicion: "Instrumento médico que sirve para explorar los sonidos producidos por los órganos de las cavidades del pecho y del abdomen.",
}, {
    palabra: "recoleccion",
    definicion: "Acción o actividad de recolectar los frutos de la tierra.Conjunto de frutos recolectados.",
}]

$botonDefinicion.addEventListener("click", function () {
    const palabraBuscada = $inputPalabra.value;
    const resultado = diccionario.find(elemento => elemento.palabra === palabraBuscada);
    console.log(resultado);
    if (resultado) {
        $recuadroCeleste.textContent = resultado.definicion;
    } else {
        $recuadroCeleste.textContent = "lo sentimos, nuestro diccionario no dispone de esta esta definición por el momento";
    }
});