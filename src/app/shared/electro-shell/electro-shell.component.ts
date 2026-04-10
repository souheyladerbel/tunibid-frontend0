import { Component } from '@angular/core';

@Component({
  selector: 'app-electro-shell',
  templateUrl: './electro-shell.component.html',
  styleUrls: ['./electro-shell.component.css'],
})
export class ElectroShellComponent {
  readonly currentYear = new Date().getFullYear();
}
