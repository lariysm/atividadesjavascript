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

 

