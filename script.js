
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




const $botonComprar = document.querySelector('.card button');
const $circulo = document.querySelector('.circulo');
const $precioSillaLiving = document.querySelector('.card span');

let cantidadProductos = 0;

const precio = Number($precioSillaLiving.textContent);

let totalCompra = 0;

const $elementoTotal = document.querySelector('.total');

$botonComprar.addEventListener("click", function () {
    cantidadProductos++;
    $circulo.textContent = cantidadProductos;
    totalCompra += precio;
    $elementoTotal.textContent = "TOTAL: $" + totalCompra;
});

const $botonSacar = document.getElementById('sacarItem');

$botonSacar.addEventListener("click", function () {
    if (cantidadProductos > 0) {
        cantidadProductos--;
        $circulo.textContent = cantidadProductos;

        totalCompra -= precio;

        $elementoTotal.textContent = "TOTAL: $" + totalCompra;
    }
});




let usuarioAdministrador = "Cosme Fulanito";
let password = "Admin123";

let productos = [{
    nombre: "remera",
    precio: 2500,
    stock: 40,
}, {
    nombre: "buzo",
    precio: 5750,
    stock: 32,
}];

let usuarioIngresado = prompt("Ingrese su usuario");
let passWordIngresada = prompt("Ingrese su contraseña");

if (usuarioIngresado === usuarioAdministrador && passWordIngresada === password) {
    alert("Bienvenido, Administrador");

    let nombreProducto =prompt("Ingrese el nombre del producto");
    let precioProducto = Number(prompt("Ingrese el precio"));
    let stockProducto = Number(prompt("Ingrese el stock"));

    let nuevoProducto = {
        nombreProducto: nombreProducto,
        precio: precioProducto,
        stock: stockProducto,
    };

    productos.push(nuevoProducto);

    alert("Producto agregado correctamente");
} else {
    alert("Usuario o contraseña incorrecta");
}
console.log(productos);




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

const turnos = [
    {
        especialidad: "Cardiología",
        paciente: "Marcos González",
        diaturno: 1,
        horario: "09:30"
    },
    {
        especialidad: "Dermatología",
        paciente: "Juana Pérez",
        diaturno: 3,
        horario: "11:00"
    },
    {
        especialidad: "Pediatría",
        paciente: "Lucio Fernández",
        diaturno: 4,
        horario: "15:45"
    },
    {
        especialidad: "Traumatología",
        paciente: "Carla Ruiz",
        diaturno: 5,
        horario: "08:15"
    }
];

function filtrarTurnos(especialidadBuscada) {
    const resultado = turnos.filter(
        turno => turno.especialidad === especialidadBuscada
    );
    if (
        resultado.length === 0
    ) {
        return "No se poseen turnos agendados para la especialidad solicitada";
    }

    return resultado;
};


function obtenerProximoTurno(diaActual) {
    const resultado = turnos.find(
        turno => turno.diaturno >= diaActual
    );

    return resultado;
};

console.log(obtenerProximoTurno(2));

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

const vehiculos = [];

function agregarVehiculo(marca,
    anio,
    titular) {
    if (!marca || !anio || !titular) {
        return " no podemos agregar el vehículo ya que falta completar un dato";
    }

    vehiculos.push({
        marca: marca,
        anio: anio,
        titular: titular,
        reparado: false
    });
};

agregarVehiculo("Toyota", 2022, "Ignacio");
agregarVehiculo("Ford", 2020, "Martín");

console.log(vehiculos);

console.log(vehiculos[1]);

let producto = [{
    nombre: "agenda 2026",
    precio: 35000,
    stock: 100
}, {
    nombre: "cartuchera",
    precio: 11400,
    stock: 22
}, {
    nombre: "pluma",
    precio: 30000,
    stock: 3
}, {
    nombre: "crayones jumbo",
    precio: 4600,
    stock: 47
}, {
    nombre: "cuaderno a4",
    precio: 8100,
    stock: 111
}]

function modificarStock(nombreProducto, cantidad) {
    const encontrarProducto = producto.find(producto => producto.nombre === nombreProducto)
    encontrarProducto.stock = encontrarProducto.stock - cantidad;

    if (0 === encontrarProducto.stock) {

        return `Nos quedamos sin el producto ${nombreProducto}, reponer!`;
    } else {

        return `Cantidad restante del producto ${nombreProducto} : ${encontrarProducto.stock}`;
    }
}

console.log(modificarStock("pluma", 1));


let pacientes = [{
    nombre: "Pepito",
    edad: 2,
    tipo: "perro",
    veterinario: "Julia"
}, {
    nombre: "Merlin",
    edad: 10,
    tipo: "gato",
    veterinario: "Marcos"
}, {
    nombre: "Pipo",
    edad: 12,
    tipo: "hamster",
    veterinario: "Julia"
}, {
    nombre: "Ara",
    edad: 4,
    tipo: "perro",
    veterinario: "Luciano"
}, {
    nombre: "Berlin",
    edad: 8,
    tipo: "gato",
    veterinario: "Nora"
}, {
    nombre: "Nino",
    edad: 3,
    tipo: "perro",
    veterinario: "Marcos"
}]

function buscarPaciente(paciente, veterinario) {
    const pacienteEncontrado = pacientes.find(p => p.nombre === paciente);
    if (pacienteEncontrado === undefined) {
        return `No se encuentra el paciente ${paciente} entre los pacientes de la veterinaria`;
    }
    if (pacienteEncontrado.veterinario !== veterinario) {
        return `El paciente ${paciente} no esta asignado entre los pacientes de ${veterinario}`;
    }
    return pacienteEncontrado;
}

console.log(buscarPaciente("Nino", "Julia"));
console.log(buscarPaciente("Bilbo", "Julia"));
console.log(buscarPaciente("Merlin", "Marcos"));
