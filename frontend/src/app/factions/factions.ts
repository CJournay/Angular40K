import { Component } from '@angular/core';

@Component({
  selector: 'app-factions',
  template: `
    <main>
      <h1>Factions</h1>
      <p>Données d’exemple, en attendant le branchement au backend.</p>
      <ul>
        @for (faction of factions; track faction) {
          <li>{{ faction }}</li>
        }
      </ul>
    </main>
  `,
  styles: `
    main { max-width: 32rem; margin: 3rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; }
    ul { list-style: none; padding: 0; }
    li { padding: 0.75rem 0; border-bottom: 1px solid #8886; }
  `,
})
export class Factions {
  readonly factions = ['Space Marines', 'Orks', 'Nécrons', 'Tyranides'];
}
