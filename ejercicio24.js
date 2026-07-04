function prestamo(monto) {
    let interesAnual = monto * 0.05;
    let interesTrimestre = interesAnual / 4;
    let interesMensual = interesAnual / 12;
    let interesTotal = interesAnual * 5;
    let totalPagar = monto + interesTotal;
    return"de interesces en un año se ha pagado "+interesAnual+
    " el interes que se ha pagado hasta el trecer trimestre del año es"+(interesTrimestre*3)+
    " el interes que se ha pagado en el primer mes es "+interesMensual+
    " el total que se va a pagar mas es "+totalPagar
}
console.log(prestamo(10000000))
