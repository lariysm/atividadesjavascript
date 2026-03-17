function exercicio8 () {
    const numero = Number(prompt("Digite um número inteiro:"))
    alert(numero*0)
    alert(numero*1)
    alert(numero*2)
    alert(numero*3)
    alert(numero*4)
    alert(numero*5)
    alert(numero*6)
    alert(numero*7)
    alert(numero*8)
    alert(numero*9)
    alert(numero*10)

}
const buttonExercicio8 = document.getElementById("exercicio8")
buttonExercicio8.addEventListener('click', () => { exercicio8() })