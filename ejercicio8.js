function GANANCIA (invercion){
    let gananciames = invercion*0.02;
    return "si invierte "+invercion+" la ganancia mensual es: " + gananciames;
}
console.log(GANANCIA(parseInt(Math.random()*900000+100000)));