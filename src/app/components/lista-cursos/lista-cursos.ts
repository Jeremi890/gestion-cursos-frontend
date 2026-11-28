import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Curso } from '../../models/curso';

// Componente encargado de mostrar la tabla de cursos y emitir el evento de eliminación
@Component({
  imports: [CommonModule],
  selector: 'app-lista-cursos',
  styleUrl: './lista-cursos.css',
  templateUrl: './lista-cursos.html',
})
export class ListaCursos {
  // Lista de cursos recibida desde el componente padre (App)
  @Input() cursos: Curso[] = [];

  // Evento que envía al componente padre el id del curso a eliminar
  @Output() eliminarCurso = new EventEmitter<number>();

  // Emite el id del curso seleccionado cuando se presiona el botón Eliminar
  onEliminar(id: number): void {
    this.eliminarCurso.emit(id);
  }
}
