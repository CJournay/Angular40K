import { Routes } from '@angular/router';
import { Factions } from './factions/factions';
import { ArmyLists } from './army-lists/army-lists';
import {UnitLists} from './unit-lists/unit-lists';

export const routes: Routes = [
  { path: '', component: Factions },
  { path: 'armylistes', component: ArmyLists },
  { path: 'unitlistes', component: UnitLists },
  { path: '**', redirectTo: '' },
];
