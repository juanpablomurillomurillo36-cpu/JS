function porcentajeHombreMujeres(hombre,mujeres){
    let porcentajehombres = (hombre/(mujeres+hombre))*100;
    let porcentajemujeres = (mujeres/(mujeres+hombre))*100;
    return "los "+hombre+" hombres equivalen al "+porcentajehombres+" porcineto de la clase, y las "+mujeres+ " mujeres equivalen al "+porcentajemujeres+" porciento de la clase"
}

let numerohombre=parseInt(Math.random()*30)+1;
let numeromujeres=30-numerohombre;
 
console.log(porcentajeHombreMujeres(numerohombre,numeromujeres));