function NOTADEFINITIVA (nota1, nota2, nota3) {
    let totalnota1 = nota1 * 0.2;
    let totalnota2 = nota2 * 0.3;
    let totalnota3 = nota3 * 0.5;
    let notadefinitiva = totalnota1 + totalnota2 + totalnota3;
    return "la nota definitiva es "+notadefinitiva;
}
console.log(NOTADEFINITIVA(5, 5, 5));