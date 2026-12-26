import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-factions',
  imports: [RouterLink],
  styleUrl: './factions.css',
  templateUrl: './factions.html',
})
export class Factions {
  readonly factions = ['Space Marines', 'Orks', 'T\'au','Nécrons', 'Tyranides'];
}
