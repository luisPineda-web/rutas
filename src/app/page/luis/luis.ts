// luis.component.ts
import { Component, signal, computed } from '@angular/core';

interface ElementoQuimico {
  numero: number;
  simbolo: string;
  nombre: string;
  masa: number;
  grupo: number;
  periodo: number;
  color: string;
  categoria: string;
}

@Component({
  selector: 'app-luis',
  standalone: true,
  // No necesitas imports porque usamos la nueva sintaxis
  template: `
    <div class="tabla-periodica">
      <h1>Tabla Periódica - Primeros 20 Elementos</h1>
      
      <!-- Selector de categoría -->
      <div class="filtros">
        <button 
          [class.active]="categoriaSeleccionada() === 'todos'"
          (click)="filtrarPorCategoria('todos')">
          Todos
        </button>
        
        <!-- Nueva sintaxis @for en lugar de *ngFor -->
        @for (categoria of categorias(); track categoria) {
          <button 
            [class.active]="categoriaSeleccionada() === categoria"
            (click)="filtrarPorCategoria(categoria)">
            {{ categoria }}
          </button>
        }
      </div>

      <!-- Nueva sintaxis @if en lugar de *ngIf -->
      @if (elementoSeleccionado()) {
        <div class="detalle-elemento">
          <h2>{{ elementoSeleccionado()?.nombre }}</h2>
          <div class="detalle-contenido">
            <div class="detalle-item">
              <strong>Símbolo:</strong> {{ elementoSeleccionado()?.simbolo }}
            </div>
            <div class="detalle-item">
              <strong>Número Atómico:</strong> {{ elementoSeleccionado()?.numero }}
            </div>
            <div class="detalle-item">
              <strong>Masa Atómica:</strong> {{ elementoSeleccionado()?.masa }} u
            </div>
            <div class="detalle-item">
              <strong>Categoría:</strong> {{ elementoSeleccionado()?.categoria }}
            </div>
            <div class="detalle-item">
              <strong>Período:</strong> {{ elementoSeleccionado()?.periodo }}
            </div>
            <div class="detalle-item">
              <strong>Grupo:</strong> {{ elementoSeleccionado()?.grupo }}
            </div>
          </div>
        </div>
      }

      <!-- Tabla periódica en grid con nueva sintaxis -->
      <div class="tabla-grid">
        @for (fila of [1, 2, 3, 4]; track fila) {
          <div class="fila">
            @for (grupo of grupos; track grupo) {
              @let elemento = obtenerElemento(fila, grupo);
              <div 
                class="celda"
                [class.vacio]="!elemento"
                [class.seleccionado]="elementoSeleccionado()?.numero === elemento?.numero"
                [style.background-color]="elemento?.color || '#f0f0f0'"
                (click)="seleccionarElemento(elemento)">
                
                @if (elemento) {
                  <div class="contenido-celda">
                    <div class="numero">{{ elemento.numero }}</div>
                    <div class="simbolo">{{ elemento.simbolo }}</div>
                    <div class="nombre">{{ elemento.nombre }}</div>
                    <div class="masa">{{ elemento.masa }}</div>
                  </div>
                }
              </div>
            }
          </div>
        }
      </div>

      <!-- Lista de elementos filtrados con nueva sintaxis -->
      <div class="lista-elementos">
        <h3>Elementos ({{ elementosFiltrados().length }})</h3>
        <div class="elementos-grid">
          @for (elemento of elementosFiltrados(); track elemento.numero) {
            <div 
              class="elemento-item"
              [style.background-color]="elemento.color"
              (click)="seleccionarElemento(elemento)">
              <div class="simbolo-lista">{{ elemento.simbolo }}</div>
              <div class="nombre-lista">{{ elemento.nombre }}</div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`...`] // Tus estilos aquí
})
export class LuisComponent {
  // Señal para almacenar todos los elementos
  private elementos = signal<ElementoQuimico[]>([
    // Período 1
    { numero: 1, simbolo: 'H', nombre: 'Hidrógeno', masa: 1.008, grupo: 1, periodo: 1, color: '#a6d8ff', categoria: 'No metal' },
    { numero: 2, simbolo: 'He', nombre: 'Helio', masa: 4.0026, grupo: 18, periodo: 1, color: '#ffb3ba', categoria: 'Gas noble' },
    
    // Período 2
    { numero: 3, simbolo: 'Li', nombre: 'Litio', masa: 6.94, grupo: 1, periodo: 2, color: '#ffb3ba', categoria: 'Metal alcalino' },
    { numero: 4, simbolo: 'Be', nombre: 'Berilio', masa: 9.0122, grupo: 2, periodo: 2, color: '#ffb3ba', categoria: 'Metal alcalinotérreo' },
    { numero: 5, simbolo: 'B', nombre: 'Boro', masa: 10.81, grupo: 13, periodo: 2, color: '#a6d8ff', categoria: 'Metaloide' },
    { numero: 6, simbolo: 'C', nombre: 'Carbono', masa: 12.011, grupo: 14, periodo: 2, color: '#a6d8ff', categoria: 'No metal' },
    { numero: 7, simbolo: 'N', nombre: 'Nitrógeno', masa: 14.007, grupo: 15, periodo: 2, color: '#a6d8ff', categoria: 'No metal' },
    { numero: 8, simbolo: 'O', nombre: 'Oxígeno', masa: 15.999, grupo: 16, periodo: 2, color: '#a6d8ff', categoria: 'No metal' },
    { numero: 9, simbolo: 'F', nombre: 'Flúor', masa: 18.998, grupo: 17, periodo: 2, color: '#a6d8ff', categoria: 'Halógeno' },
    { numero: 10, simbolo: 'Ne', nombre: 'Neón', masa: 20.18, grupo: 18, periodo: 2, color: '#ffb3ba', categoria: 'Gas noble' },
    
    // Período 3
    { numero: 11, simbolo: 'Na', nombre: 'Sodio', masa: 22.99, grupo: 1, periodo: 3, color: '#ffb3ba', categoria: 'Metal alcalino' },
    { numero: 12, simbolo: 'Mg', nombre: 'Magnesio', masa: 24.305, grupo: 2, periodo: 3, color: '#ffb3ba', categoria: 'Metal alcalinotérreo' },
    { numero: 13, simbolo: 'Al', nombre: 'Aluminio', masa: 26.982, grupo: 13, periodo: 3, color: '#b0ffb0', categoria: 'Metal' },
    { numero: 14, simbolo: 'Si', nombre: 'Silicio', masa: 28.086, grupo: 14, periodo: 3, color: '#a6d8ff', categoria: 'Metaloide' },
    { numero: 15, simbolo: 'P', nombre: 'Fósforo', masa: 30.974, grupo: 15, periodo: 3, color: '#a6d8ff', categoria: 'No metal' },
    { numero: 16, simbolo: 'S', nombre: 'Azufre', masa: 32.06, grupo: 16, periodo: 3, color: '#a6d8ff', categoria: 'No metal' },
    { numero: 17, simbolo: 'Cl', nombre: 'Cloro', masa: 35.45, grupo: 17, periodo: 3, color: '#a6d8ff', categoria: 'Halógeno' },
    { numero: 18, simbolo: 'Ar', nombre: 'Argón', masa: 39.95, grupo: 18, periodo: 3, color: '#ffb3ba', categoria: 'Gas noble' },
    
    // Período 4
    { numero: 19, simbolo: 'K', nombre: 'Potasio', masa: 39.098, grupo: 1, periodo: 4, color: '#ffb3ba', categoria: 'Metal alcalino' },
    { numero: 20, simbolo: 'Ca', nombre: 'Calcio', masa: 40.078, grupo: 2, periodo: 4, color: '#ffb3ba', categoria: 'Metal alcalinotérreo' }
  ]);

  // Señal para la categoría seleccionada
  categoriaSeleccionada = signal<string>('todos');
  
  // Señal para el elemento seleccionado
  elementoSeleccionado = signal<ElementoQuimico | null>(null);
  
  // Grupos de la tabla periódica (1-18)
  grupos = Array.from({ length: 18 }, (_, i) => i + 1);
  
  // Señal computada para obtener las categorías únicas
  categorias = computed(() => {
    const cats = new Set(this.elementos().map(e => e.categoria));
    return Array.from(cats).sort();
  });
  
  // Señal computada para obtener los elementos filtrados
  elementosFiltrados = computed(() => {
    const categoria = this.categoriaSeleccionada();
    if (categoria === 'todos') {
      return this.elementos();
    }
    return this.elementos().filter(e => e.categoria === categoria);
  });
  
  // Método para obtener un elemento por período y grupo
  obtenerElemento(periodo: number, grupo: number): ElementoQuimico | undefined {
    return this.elementos().find(e => e.periodo === periodo && e.grupo === grupo);
  }
  
  // Método para filtrar por categoría
  filtrarPorCategoria(categoria: string): void {
    this.categoriaSeleccionada.set(categoria);
  }
  
  // Método para seleccionar un elemento
  seleccionarElemento(elemento: ElementoQuimico | undefined): void {
    if (elemento) {
      this.elementoSeleccionado.set(elemento);
      
      // Animación de scroll al detalle en móviles
      if (window.innerWidth <= 768) {
        setTimeout(() => {
          document.querySelector('.detalle-elemento')?.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
        }, 100);
      }
    }
  }
}