function operaciones(numer1,numer2){
    return [numer1 + numer2, 
        numer1 - numer2,
         numer1 * numer2, 
        parseInt (numer1 / numer2)];
}

console.log(operaciones(parseInt(Math.random()*100),parseInt(Math.random()*100)));