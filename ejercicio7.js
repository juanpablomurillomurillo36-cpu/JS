function HORAENSEGUNDOS (hora, minutos, segundos) {
    let horaensegundos = hora*60*60;
    let minutosensegundos = minutos * 60;
    let total = horaensegundos + minutosensegundos + segundos;
    return "la cantidad de segundos es: " + total;
}
console.log(HORAENSEGUNDOS(
parseInt(Math.random()*24),
parseInt(Math.random()*60),
parseInt(Math.random()*60)));