export interface ITask {
  id: number;
  nombre: string;
  completada: boolean;
}

export class Task implements ITask {
  id: number;
  nombre: string;
  completada: boolean;

  constructor(id: number, nombre: string, completada: boolean = false) {
    this.id = id;
    this.nombre = nombre;
    this.completada = completada;
  }
}
