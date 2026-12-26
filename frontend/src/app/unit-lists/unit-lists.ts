import { Component , signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Unit } from '../models/unit.model';
import {Buttoncomponent} from '../buttoncomponent/buttoncomponent';

@Component({
  imports: [RouterLink, Buttoncomponent],
  selector: 'app-unit-lists',
  styleUrl: './unit-lists.css',
  templateUrl: './unit-lists.html',
})
export class UnitLists {
  units = signal<Unit[]>([
    {id: 1, name: "Intercessors", points : 80},
    {id: 2, name: "Devastator", points : 160}
  ]);
  unitInArmy = signal<Unit[]>([]);
  addUnit(unit : Unit) {
    this.unitInArmy.update(list => [...list, unit])
  }
}
