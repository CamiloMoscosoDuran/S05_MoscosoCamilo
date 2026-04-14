import { Component } from '@angular/core';
import { TaskService } from './task.service';
import { Task } from './task';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  constructor(private taskService: TaskService){} 

  get tareas(): Task[] {
    return this.taskService.getTareas();
  }

  get totalTareas(): number {
    return this.tareas.length;
  }

  agregarTarea(tarea: string): void {
    this.taskService.agregarTarea(tarea);
  }

  eliminarTarea(id: number): void {
    this.taskService.eliminarTarea(id);
  }

  marcarCompletada(id: number): void {
    this.taskService.marcarComoCompletada(id);
  }
}
