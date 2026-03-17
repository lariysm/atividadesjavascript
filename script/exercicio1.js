// função exercicio1
// getElementbyId exercicio1
// addEventListner exercicio1

function exercicio1 () {
const numero = Number(prompt("Digite um numero:"))
const outroNumero = Number(prompt("Digite outro numero:"))
alert(numero+outroNumero)
}
const buttonExercicio1 = document.getElementById("exercicio1")
buttonExercicio1.addEventListener('click', () => { exercicio1() })

// função exercicio2
// getElementById exercicio2 
// getEventLinstner exercicio2

function exercicio2 () {
    const numero = Number(prompt("Valor que recebe por hora:"))
    const valor = Number(prompt("Digite as horas trabalhadas:"))
    alert(numero*valor) 

}
const buttonExercicio2 = document.getElementById("exercicio2")
buttonExercicio2.addEventListener('click', () => { exercicio2() })

// função exercicio3
// getElementById exercicio3
// getEventLinstner exercicio3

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

// função exercicio4
// getElementById exercicio4
// getEventLinstner exercicio4

function exercicio4 () {
const graus=Number(prompt("Digite a temperatura em graus Celsius:"))
alert((9*(graus)+160)/5)

}
const buttonExercicio4 = document.getElementById("exercicio4")
buttonExercicio4.addEventListener('click', () => { exercicio4() })

// função exercicio5
// getElementById exercicio5
// getEventLinstner exercicio5

function exercicio5 () {
const distância= Number(prompt("Digite a distância em milhas:"))
alert(distância*1.60934)
}
const buttonExercicio5 = document.getElementById("exercicio5")
buttonExercicio5.addEventListener('click', () => { exercicio5() })

// função exercicio6
// getElementById exercicio6
// getEventLinstner exercicio6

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

// função exercicio7
// getElementById exercicio7
// getEventLinstner exercicio7

function exercicio7 () {
const quilômetros = Number(prompt("Digite a distância em quilômetros:"))
const resultad0 = (quilômetros*1000)
alert(resultad0)
const resultad1 = (quilômetros*100000)
alert(resultad1)
} 
const buttonExercicio7 = document.getElementById("exercicio7")
buttonExercicio7.addEventListener('click', () => { exercicio7() })

// função exercicio8
// getElementById exercicio8
// getEventLinstner exercicio8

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

// exercicio 9 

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

// exercicio 10 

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

// exercicio 11
function exercicio11 () {

    const numero = Number (prompt("Digite um número:"))
    const numero2 = Number (prompt("Digite outro número:"))
    const função = prompt("Digite a função desejada:")
    
     if (função == "+") {
        const resultadoSoma = numero + numero2
        alert("O resultado da soma é:" + resultadoSoma)
  }  else if (função == "-") {
    const resultadoSubtração = numero + numero2
     alert("O resultado da subtração é:" - resultadoSubtração)
  } else if (função == "/") {
    const resultadoDivisão = numero / numero2
     alert("O resultado da Divisão é:" + resultadoDivisão)
  } else if (função == "*") {  
      const resultadoMultiplicação = numero * numero2
      alert("O resultado da multiplicação é:" + resultadoMultiplicação)
  }
 }
const buttonExercicio11 = document.getElementById("exercicio11")
buttonExercicio11.addEventListener('click', () => { exercicio11() })

// exercicio 12
