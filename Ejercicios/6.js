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