import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RutasComponent } from './rutas/rutas';
import { FibonacciComponent } from './page/fibonacci/fibonacci.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet
    ,RutasComponent
    ,FibonacciComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'repasando';
}
