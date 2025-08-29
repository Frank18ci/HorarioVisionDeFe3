import { horarios, turnos } from "../model/horarioType";

// Funciones de guardado de horario para ventana emergente
export function setearHorario(horario: horarios) : void {
    localStorage.setItem("horario", JSON.stringify(horario))
}
export function obtenerHorarioJSON() : horarios {
    const dataString = localStorage.getItem("horario");
    let data: horarios;
    try {
        data = dataString ? JSON.parse(dataString) as horarios : { nombre: "", horainicio: "", tiempos: [] };
        if (
            !data ||
            typeof data !== "object" ||
            typeof data.nombre !== "string" ||
            typeof data.horainicio !== "string" ||
            !Array.isArray(data.tiempos)
        ) {
            data = { nombre: "", horainicio: "", tiempos: [] };
        }
    } catch {
        data = { nombre: "", horainicio: "", tiempos: [] };
    }
    return data;
}

// Funciones de guardado de horarios
export function setearHorarios() : void {
    localStorage.setItem("horarios", JSON.stringify(horariosJSON))
}
export function obtenerJSON() : turnos {
    let data : turnos = localStorage.getItem("horarios") as unknown as turnos;
    if(!data){
        setearHorarios();
        data = localStorage.getItem("horarios") as unknown as turnos;
    }
    return JSON.parse(data as unknown as string) as turnos;
}
export function guardarJSON(horarios: turnos) {
    localStorage.setItem("horarios", JSON.stringify(horarios));
}

const horariosJSON: turnos = {
    "turnos": [
        {
            "nombre": "primero",
            "horainicio": "08:00:00",
            "tiempos": [
                {
                    "tiempo": "25",
                    "texto": "Alabanza"
                },
                {
                    "tiempo": "55",
                    "texto": "Predica"
                },
                {
                    "tiempo": "5",
                    "texto": "Ofrenda"
                },
                {
                    "tiempo": "5",
                    "texto": "Anuncios"
                }
            ]
        },
        {
            "nombre": "segundo",
            "horainicio": "11:45:00",
            "tiempos": [
                {
                    "tiempo": "25",
                    "texto": "Alabanza"
                },
                {
                    "tiempo": "55",
                    "texto": "Predica"
                },
                {
                    "tiempo": "5",
                    "texto": "Ofrenda"
                },
                {
                    "tiempo": "5",
                    "texto": "Anuncios"
                }
            ]
        },
        {
            "nombre": "tercero",
            "horainicio": "18:00:00",
            "tiempos": [
                {
                    "tiempo": "25",
                    "texto": "Alabanza"
                },
                {
                    "tiempo": "55",
                    "texto": "Predica"
                },
                {
                    "tiempo": "5",
                    "texto": "Ofrenda"
                },
                {
                    "tiempo": "5",
                    "texto": "Anuncios"
                }
            ]
        },
        {
            "nombre": "sabado",
            "horainicio": "06:00:00",
            "tiempos": [
                {
                    "tiempo": "25",
                    "texto": "Alabanza"
                },
                {
                    "tiempo": "55",
                    "texto": "Predica"
                },
                {
                    "tiempo": "5",
                    "texto": "Ofrenda"
                },
                {
                    "tiempo": "5",
                    "texto": "Anuncios"
                }
            ]
        }
    ]
}