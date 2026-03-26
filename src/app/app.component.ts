import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RutasComponent } from './rutas/rutas';
//import { FibonacciComponent } from './page/fibonacci/fibonacci.component';
import { LuisComponent } from './page/luis/luis';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet
    ,RutasComponent
    //,FibonacciComponent
    ,LuisComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'repasando';
}
