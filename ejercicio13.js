function salario(horas,pago){
    let salarioTotal=pago*horas;
    return "ya que las horas trabajadas son "+horas+" y el pago por hora es de "+pago+",entonces el pago por las horas trabajadas es "+salarioTotal
}
 let cantidadHoras= parseInt(Math.random()*180+1);
 let valorHora= parseInt(Math.random()*20001)+30000;
console.log(salario(cantidadHoras,valorHora));