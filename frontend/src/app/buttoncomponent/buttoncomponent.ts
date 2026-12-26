import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  template: `
    <button type="button" [disabled]="disabled()" (click)="pressed.emit()">
      {{ label() }}
    </button>
  `,
  styles: `button { padding: 8px 16px; cursor: pointer; }`,
})

export class Buttoncomponent {
  label = input.required<string>();
  disabled = input(false);
  pressed = output<void>();
}
