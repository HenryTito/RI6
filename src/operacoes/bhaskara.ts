import Calculo from '../calculo';
import readlineSync from 'readline-sync'; 

export default class Bhaskara extends Calculo {
  public calcular(a: number, b: number): string {
    const c = Number(readlineSync.question('Informe o valor de c: '));
    const delta = b ** 2 - 4 * a * c;

    if (delta < 0) return "Sem raízes reais";

    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    return `x1 = ${x1}, x2 = ${x2}`;
  }
}