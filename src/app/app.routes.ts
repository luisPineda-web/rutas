import { Routes } from '@angular/router';


import {CounterPageComponent} from './page/Counter/counter';
import { DragonballPageComponent} from './page/DragonBall/dragonBall';
import { FibonacciComponent } from './page/fibonacci/fibonacci.component';
import { LuisComponent } from './page/luis/luis';
//FibonacciComponent

export const routes: Routes = [



   {
    path: 'Contador',
    component: CounterPageComponent,
  },
  {
    path: 'dragonball',
    component: DragonballPageComponent,
  },

  /*{
    path:'**',
    redirectTo:'hero',

  },*/
  {
    path:'Fibonacci',
    component:FibonacciComponent,
  },
  {
    path:'luiss',
    component:LuisComponent,
  },



];
