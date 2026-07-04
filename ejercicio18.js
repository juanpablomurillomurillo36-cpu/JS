function pagosMatricula(matricula){
    let cuota1=matricula*0.40;
    let cuota2=matricula*0.25;
    let cuota3=matricula*0.20;
    let cuota4=matricula*0.15;
    return "el valor de la primera cuota de la matricula es "+cuota1+
    " el valor de la segunda cuota de la matricula es "+cuota2+
    " el valor de la trecera cuota de la matricula es "+cuota3+
    " el valor de la cuatra cuota de la matricula es "+cuota4;
}
console.log(pagosMatricula(10000000))