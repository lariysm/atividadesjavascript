function exercicio7 () {
const quilômetros = Number(prompt("Digite a distância em quilômetros:"))
const resultad0 = (quilômetros*1000)
alert(resultad0)
const resultad1 = (quilômetros*100000)
alert(resultad1)
} 
const buttonExercicio7 = document.getElementById("exercicio7")
buttonExercicio7.addEventListener('click', () => { exercicio7() })