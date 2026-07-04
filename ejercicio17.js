function pagoMes(salario,ahorro){
    let aporteSalud= salario*0.125;
    let fodoPensiones= salario*0.16;   
    let salarioNeto=salario-aporteSalud-fodoPensiones-ahorro;
    return  "el ,salario es "+(salario)+",el aporte a la salud es "+(aporteSalud)+
    ", el aporte al fondo de penciones es "+(fodoPensiones)+", el ahorro es de "+(ahorro)+", el total del salario descontando todo es "+salarioNeto
}
console.log(pagoMes(2000000,600000))