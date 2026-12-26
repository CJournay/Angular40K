import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-army-lists',
  imports: [RouterLink],
  styleUrl: './army-lists.css',
  templateUrl: './army-lists.html',
})
export class ArmyLists {
  readonly armyLists = ['Aeldar', 'Black Templar','Iron warriors'];
}

