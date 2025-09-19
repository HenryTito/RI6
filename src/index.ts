import * as readline from 'readline';
import Soma from './operacoes/soma';
import Subtracao from './operacoes/subtracao';
import Multiplicacao from './operacoes/multiplicacao';
import Divisao from './operacoes/divisao';
import Potencia from './operacoes/potencia';
import Radiciacao from './operacoes/radiciacao';
import Bhaskara from './operacoes/bhaskara';
import Calculo from './calculo';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("OBS, seguem os nomes das operacoes para funcionar no input (Somar, Subtrair, Multiplicar, Dividir, Potencia, Radiciacao e Bhaskara)):\n")
rl.question(

  'Digite: numero1 numero2 operacao (ex: 4 2 Somar. LEIA ACIMA!): ',
  (valor) => {
    const partes = valor.trim().split(' ');
    const n1 = Number(partes[0]);
    const n2 = Number(partes[1]);
    const op = partes[2];
    let calculo: Calculo;

    switch (op) {
      case 'Somar': calculo = new Soma(); break;
      case 'Subtrair': calculo = new Subtracao(); break;
      case 'Multiplicar': calculo = new Multiplicacao(); break;
      case 'Dividir': calculo = new Divisao(); break;
      case 'Potencia': calculo = new Potencia(); break;
      case 'Radiciacao': calculo = new Radiciacao(); break;
      case 'Bhaskara': calculo = new Bhaskara(); break;
      default:
        console.log('Operação inválida');
        rl.close();
        return;
    }

    const resultado = calculo.calcular(n1, n2);
    console.log(`Resultado: ${resultado}`);
    rl.close();
  }
);