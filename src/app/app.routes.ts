import { Routes } from '@angular/router';


import {CounterPageComponent} from './page/Counter/counter';
import { DragonballPageComponent} from './page/DragonBall/dragonBall';
import { FibonacciComponent } from './page/fibonacci/fibonacci.component';

export const routes: Routes = [

{ path: '', component: CounterPageComponent },
    {
    path: 'hero',
    component: DragonballPageComponent,
  },

   {
    path: '',
    component: CounterPageComponent,
  },
  {
    path: 'dragonball',
    component: DragonballPageComponent,
  },

  {
    path:'**',
    redirectTo:'hero',

  },
  {
    path:'Fibonacci',
    component:FibonacciComponent,
  },



];
