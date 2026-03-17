function exercicio4 () {
const graus=Number(prompt("Digite a temperatura em graus Celsius:"))
alert((9*(graus)+160)/5)

}
const buttonExercicio4 = document.getElementById("exercicio4")
buttonExercicio4.addEventListener('click', () => { exercicio4() })