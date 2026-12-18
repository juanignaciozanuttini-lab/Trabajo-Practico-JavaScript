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
