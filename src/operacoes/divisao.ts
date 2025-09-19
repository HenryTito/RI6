import Calculo from '../calculo';
export default class Divisao extends Calculo {
  public calcular(a: number, b: number): number {
    if (b === 0) throw new Error("Divisão por zero");
    return a / b;
  }
}