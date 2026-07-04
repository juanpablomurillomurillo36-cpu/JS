function pagoDia(gananciaDia){
    let pagoConductor=gananciaDia*0.19
    return "ya que el conductor recaudo "+gananciaDia+
    ",entoces le corresponde el 19% porciento del recaudo que equivale a "+
    pagoConductor
};
console.log(pagoDia(parseInt(Math.random()*400001)+100000));