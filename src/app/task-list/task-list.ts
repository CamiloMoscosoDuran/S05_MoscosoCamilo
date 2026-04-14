import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../task';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  @Input() tareas: Task[] = [];
  @Output() tareaEliminada = new EventEmitter<number>();
  @Output() tareaCompletada = new EventEmitter<number>();

  eliminar(id: number): void {
    this.tareaEliminada.emit(id);
  }

  marcarCompletada(id: number): void {
    this.tareaCompletada.emit(id);
  }
}
