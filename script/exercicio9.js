function exercicio9 () {
const nota1 = Number(prompt("Digite a primeira nota:"))
const nota2 = Number(prompt("Digite a segunda nota:"))
const nota3 = Number(prompt("Digite a teceira nota:"))

const media = (nota1+nota2+nota3) / 3
console.log(media)

if (media < 5 ) {
  alert("Reprovado")
} else if (media >= 5 && media > 7 ) {
    alert("Recuperação")
} else if (media >= 7 && media >7) {
    alert("Aprovado")
}
}
const buttonExercicio9 = document.getElementById("exercicio9")
buttonExercicio9.addEventListener('click', () => { exercicio9() })
