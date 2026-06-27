function PRECIOVENTA (valorcompra) {
     let PRECIO= valorcompra;
     let IVA = valorcompra * 0.19;
     let total= valorcompra + IVA;
     let descuento = valorcompra-(valorcompra*0.10);
     return "el valor de la compra es: "+valorcompra+
     " el valor del iva es: "+IVA+
     " el valor de la compra mas el iva es:"+total+
     " el valor de la compra con el descuento del 10% (si tener en cuenta el IVA) es: "+ descuento;
}

console.log(PRECIOVENTA(parseInt(Math.random()*9000+1000)));
 