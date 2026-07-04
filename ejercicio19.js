function notaFinalEstudiante(nombre, programa, ficha,not1,not2,not3,not4,not5){
    let promedio=(not1+not2+not3+not4+not5)/5
    return "el estudiante "+nombre+
    " del programa de formacion "+programa+
    ", de la ficha "+ficha+
    " obtuvo un promedio de "+promedio
}
console.log(notaFinalEstudiante("juan","programacion de software",67135212,3,4,5,4,5))