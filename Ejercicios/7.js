const $confirmar = document.querySelector('button[type="submit"]');
const $passWord1 = document.getElementById("pass1");
const $passWord2 = document.getElementById("pass2");




$confirmar.addEventListener("submit", function () {

    const primerCondicion = (
        $passWord1.value.length >= 9)


    const segundaCondicion = (
        $passWord1.value.includes("!") ||
        $passWord1.value.includes("$") ||
        $passWord1.value.includes("*"));


    const tercerCondicion = (
        $passWord1.value ===
        $passWord2.value);

    const contraseñaValida = (primerCondicion && segundaCondicion && tercerCondicion);

    if (contraseñaValida) {
        alert("Contraseña valida")
    } else {
        alert("Contraseña incorrecta")
    }
});