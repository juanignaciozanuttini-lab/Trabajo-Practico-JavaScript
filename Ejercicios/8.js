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