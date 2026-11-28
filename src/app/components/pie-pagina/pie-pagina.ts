import { Component } from '@angular/core';

// Componente encargado de mostrar el pie de página institucional
@Component({
  imports: [],
  selector: 'app-pie-pagina',
  styleUrl: './pie-pagina.css',
  templateUrl: './pie-pagina.html',
})
export class PiePagina {
  // Datos institucionales y año actual calculado dinámicamente
  universidad: string = 'Universidad de Guayaquil';
  carrera: string = 'Carrera de Software';
  anioActual: number = new Date().getFullYear();
}
