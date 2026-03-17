function exercicio6 () {
const segundos = Number(prompt("Digite o evento em segundos:"))
const resultadoseg = 1/segundos
alert(segundos)
const minutos = segundos/60
alert(minutos) 
const horas = minutos/60
alert(horas)
}
const buttonExercicio6 = document.getElementById("exercicio6")
buttonExercicio6.addEventListener('click', () => { exercicio6() })