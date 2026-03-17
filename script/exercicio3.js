function exercicio3 () {
    const numero1 = Number(prompt("Digite o peso da primeira pessoa:"))
    const numero2 = Number(prompt("Digite o peso da segunda pessoa:"))
    const numero3 = Number(prompt("Digite o peso da terceira pessoa:"))
    const numero4 = Number(prompt("Digite o peso da quarta pessoa:"))
    const numero5 = Number(prompt("Digite o peso da quinta pessoa:"))
    alert((numero1+numero2+numero3+numero4+numero5)/5)

}
const buttonExercicio3 = document.getElementById("exercicio3")
buttonExercicio3.addEventListener('click', () => { exercicio3() })
