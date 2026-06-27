function SUELDOCOMICION(sueldo,ventas) {
    let valorcomicion = sueldo*0.10;
    let totalcomicion = valorcomicion*ventas;
  return "el sueldo base es: "+sueldo+
  ", el valor de la comicion por venta es: "+valorcomicion+
  ", como se tuvo "+ventas+" ventas,el valor a pagar por comiciones es: "+totalcomicion+
  ",  el total a pagar tomando en cuenta el sueldo base mas el total de comiciones es:  "+(sueldo+totalcomicion);
} 
  console.log(SUELDOCOMICION(2000000,parseInt(Math.random()*10)));