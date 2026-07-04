function apredizInformacio(nombre,dirrecion,añoNacimiento){
    let edad=(new Date().getFullYear())-añoNacimiento;
    return "el nombre del aprendiz es "+nombre+
    ", su dirrecion es "+dirrecion+
    ", su año de nacimiento es "+añoNacimiento+
    ", su edad es  "+edad;
}
console.log(apredizInformacio("juan","cl 47 20b-32",2009));