import { Injectable } from '@angular/core';
import { Task } from './task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tareas: Task[] = [
    new Task(1, 'Tarea 1'),
    new Task(2, 'Tarea 2'),
    new Task(3, 'Tarea 3')
  ];
  private nextId: number = 4;

  getTareas(): Task[] {
    return this.tareas;
  }

  agregarTarea(nombre: string): void {
    if (nombre.trim().length > 0) {
      const nuevaTarea = new Task(this.nextId++, nombre.trim());
      this.tareas.push(nuevaTarea);
    }
  }

  eliminarTarea(id: number): void {
    this.tareas = this.tareas.filter(tarea => tarea.id !== id);
  }

  marcarComoCompletada(id: number): void {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada;
    }
  }
}
