
function exercicio10 (){
const genero = prompt("Digite o seu genero H para Homem, M para Mulher:")
const altura = Number(prompt("Digite sua altura:"))

if (genero == "H") {
    const resultado = (72.7 * altura) - 58
     alert("Seu peso ideal é:" + resultado)
} else if (genero == "M") {
     const resultado = ( 62.1 * altura) - 44.7
     alert("Seu peso ideal é:"+ resultado)
 }
}
const buttonExercicio10 = document.getElementById("exercicio10")
buttonExercicio10.addEventListener('click', () => { exercicio10() })
