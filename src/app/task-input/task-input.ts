import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-task-input',
  standalone: false,
  templateUrl: './task-input.html',
  styleUrl: './task-input.css',
})
export class TaskInput {

  nuevaTarea: string = '';

  @Output() tareaAgregada = new EventEmitter<string>();

  get esValido(): boolean {
    return this.nuevaTarea.trim().length > 0;
  }

  agregar(): void {
    if (this.esValido) {
      this.tareaAgregada.emit(this.nuevaTarea);
      this.nuevaTarea = '';
    }
  }
}
