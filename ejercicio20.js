function compra(precioUnidad,cantidad,descuento){
    let total=precioUnidad*cantidad
    let iva=total*0.19
    return "el total sin  iva pero con el descuento es  "+(total-descuento)+
    ", el iva de la compra es "+iva+
    " el total con el iva es "+(iva+total);
}
console.log(compra(10000,8,2000))