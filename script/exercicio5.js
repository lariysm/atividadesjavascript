function exercicio5 () {
const distância= Number(prompt("Digite a distância em milhas:"))
alert(distância*1.60934)
}
const buttonExercicio5 = document.getElementById("exercicio5")
buttonExercicio5.addEventListener('click', () => { exercicio5() })
