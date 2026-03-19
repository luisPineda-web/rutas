import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  //selector: 'app-fibonacci',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './fibonacci.component.html',
  styleUrls: ['./fibonacci.component.css']
})
export class FibonacciComponent {
  numeroIngresado: number = 10; // Valor por defecto
  secuencia: number[] = [];
  errorMessage: string = '';

  // Método para generar la secuencia de Fibonacci
  generarFibonacci() {
    this.errorMessage = '';
    
    // Validaciones
    if (!this.numeroIngresado || this.numeroIngresado <= 0) {
      this.errorMessage = 'Por favor ingresa un número válido mayor a 0';
      this.secuencia = [];
      return;
    }

    if (this.numeroIngresado > 50) {
      this.errorMessage = 'El número es muy grande (máximo 50 para mejor rendimiento)';
      this.secuencia = [];
      return;
    }

    this.secuencia = this.calcularFibonacci(this.numeroIngresado);
  }

  // Algoritmo de Fibonacci
  private calcularFibonacci(n: number): number[] {
    const fib: number[] = [];
    
    for (let i = 0; i < n; i++) {
      if (i === 0) {
        fib.push(0);
      } else if (i === 1) {
        fib.push(1);
      } else {
        fib.push(fib[i - 1] + fib[i - 2]);
      }
    }
    
    return fib;
  }

  // Método alternativo usando recursión (más didáctico)
  fibonacciRecursivo(n: number): number {
    if (n <= 1) return n;
    return this.fibonacciRecursivo(n - 1) + this.fibonacciRecursivo(n - 2);
  }

  // Generar usando recursión (para mostrar el concepto)
  generarFibonacciRecursivo() {
    this.secuencia = [];
    for (let i = 0; i < this.numeroIngresado; i++) {
      this.secuencia.push(this.fibonacciRecursivo(i));
    }
  }

  // Calcular el número áureo (opcional)
  calcularNumeroAureo(): number {
    if (this.secuencia.length < 2) return 0;
    const last = this.secuencia[this.secuencia.length - 1];
    const prevLast = this.secuencia[this.secuencia.length - 2];
    return last / prevLast;
  }
}
