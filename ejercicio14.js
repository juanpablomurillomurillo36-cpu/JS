function compra(cant1,cant2,cant3,cant4,pre1,pre2,pre3,pre4){
    total=(cant1*pre1)+
    (cant2*pre2)+
    (cant3*pre3)+
    (cant4*pre4);
    
    return "del articulo 1 se compraron "+cant1+" unidades, "+
    "del articulo 2 se compraron "+cant2+" unidades, "+
    "del articulo 3 se compraron "+cant3+" unidades, "+
    "del articulo 4 se compraron "+cant4+" unidades "+
    ",el precio del articulo 1 es "+pre1+
    ",el precio del articulo 2 es "+pre2+
    ",el precio del articulo 3 es "+pre3+
    ",el precio del articulo 4 es "+pre4+
    ",la suma de la compra de los articulos sin el iva es "+ total+
    "y con el iva es "+total+(total*0,16)
}
console.log(compra(
    parseInt(Math.random()*5)+1,
    parseInt(Math.random()*5)+1,
    parseInt(Math.random()*5)+1,
    parseInt(Math.random()*5)+1,
    parseInt(Math.random()*4001)+1000,
    parseInt(Math.random()*4001)+1000,
    parseInt(Math.random()*4001)+1000,
    parseInt(Math.random()*4001)+1000
));