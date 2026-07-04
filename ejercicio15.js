function  venta(monto,efectivo){
     let iva= monto*0.19
     let devuelta =  efectivo-(iva+monto)
     return "la valor de la compra es "+monto+",el iva de la compra es "
     +iva+",el total con iva es "+iva+monto+",la cantidad que dio el cliente es "+
     efectivo+" por lo tanto se le devolvio "+devuelta;
};
console.log(venta(
    parseInt(Math.random()*2001)+1000,
    parseInt(Math.random()*7001)+3000,
));

