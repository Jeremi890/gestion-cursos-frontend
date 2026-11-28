import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Curso } from '../../models/curso';

// Componente con el formulario para registrar un nuevo curso
@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-formulario-curso',
  styleUrl: './formulario-curso.css',
  templateUrl: './formulario-curso.html',
})
export class FormularioCurso {
  // Propiedades enlazadas a los campos del formulario mediante [(ngModel)]
  nombre: string = '';
  docente: string = '';
  activo: boolean = true;

  // Mensaje de validación mostrado con *ngIf si faltan datos obligatorios
  mensajeError: string = '';

  // Evento que envía el nuevo curso al componente padre (App)
  @Output() cursoAgregado = new EventEmitter<Curso>();

  // Valida los campos, emite el curso creado al padre y limpia el formulario
  agregarCurso(): void {
    const nombreLimpio = this.nombre.trim();
    const docenteLimpio = this.docente.trim();

    if (!nombreLimpio || !docenteLimpio) {
      this.mensajeError = 'Por favor, ingresa el nombre del curso y el docente.';
      return;
    }

    this.mensajeError = '';

    // El id se envía en 0 porque el componente padre asigna el id automático
    const nuevoCurso: Curso = {
      id: 0,
      nombre: nombreLimpio,
      docente: docenteLimpio,
      activo: this.activo,
    };

    this.cursoAgregado.emit(nuevoCurso);

    // Limpia los campos del formulario para un nuevo registro
    this.nombre = '';
    this.docente = '';
    this.activo = true;
  }
}
