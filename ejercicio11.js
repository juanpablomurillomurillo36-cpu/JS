function calificacioFinal(notaP1,notaP2,notaP3,examenFinal,trabajoFinal){
     let notaFinal=(notaP1+notaP2+notaP3)/3*0.55+
     examenFinal*0.30+
     trabajoFinal*0.15
     return "la calificacion final es: "+parseInt(notaFinal)
}

console.log(calificacioFinal(
    parseInt(Math.random()*5)+1,
    parseInt(Math.random()*5)+1,
    parseInt(Math.random()*5)+1,
    parseInt(Math.random()*5)+1,
    parseInt(Math.random()*5)+1
))
