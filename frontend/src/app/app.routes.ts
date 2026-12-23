import { Routes } from '@angular/router';
import { Factions } from './factions/factions';

export const routes: Routes = [
  { path: '', component: Factions },
  { path: '**', redirectTo: '' },
];
