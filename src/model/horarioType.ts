export type horario = {
    tiempo: string;
    texto: string;
}
export type horarios = {
    nombre: string;
    horainicio: string;
    tiempos: horario[];
}
export type turnos = {
    turnos: horarios[];
}
