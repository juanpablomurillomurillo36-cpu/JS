function descuentoCompra(compra){
    let total=compra *0.75;
    return "el total de la compra despues de aplicar el descuento es: "+total;
}
console.log(descuentoCompra(parseInt(Math.random()*3000+1000)))