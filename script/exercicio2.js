function exercicio2 () {
    const numero = Number(prompt("Valor que recebe por hora:"))
    const valor = Number(prompt("Digite as horas trabalhadas:"))
    alert(numero*valor) 

}
const buttonExercicio2 = document.getElementById("exercicio2")
buttonExercicio2.addEventListener('click', () => { exercicio2() })
// o carinha de escuta - addEvenlistner



// Valorhoras e horastabalhadas - multiplicação


// Colocar o número do valor que recebe por hora
// Revelar quanto vai receber no final do mês