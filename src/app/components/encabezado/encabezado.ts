import { Component } from '@angular/core';

// Componente encargado de mostrar el encabezado principal del sistema
@Component({
  imports: [],
  selector: 'app-encabezado',
  styleUrl: './encabezado.css',
  templateUrl: './encabezado.html',
})
export class Encabezado {
  // Propiedades que se muestran en la vista mediante interpolación
  titulo: string = 'Sistema de Gestión de Cursos';
  asignatura: string = 'Desarrollo de Aplicaciones Web Avanzado';
}
