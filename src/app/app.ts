import { Component } from '@angular/core';
import { Encabezado } from './components/encabezado/encabezado';
import { FormularioCurso } from './components/formulario-curso/formulario-curso';
import { ListaCursos } from './components/lista-cursos/lista-cursos';
import { PiePagina } from './components/pie-pagina/pie-pagina';
import { Curso } from './models/curso';

// Componente raíz que administra la lista local de cursos e integra los demás componentes
@Component({
  imports: [Encabezado, FormularioCurso, ListaCursos, PiePagina],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // Lista local en memoria con 3 cursos iniciales de ejemplo
  cursos: Curso[] = [
    {
      id: 1,
      nombre: 'Desarrollo Web con Angular',
      docente: 'Ing. Carlos Mendoza',
      activo: true,
    },
    {
      id: 2,
      nombre: 'APIs REST con ASP.NET Core',
      docente: 'Ing. María López',
      activo: true,
    },
    {
      id: 3,
      nombre: 'Arquitectura y Patrones de Software',
      docente: 'Ing. Andrés Paredes',
      activo: false,
    },
  ];

  // Recibe el curso emitido por FormularioCurso, asigna el siguiente id y lo agrega a la lista
  agregarCurso(nuevoCurso: Curso): void {
    const ultimoId =
      this.cursos.length > 0 ? this.cursos[this.cursos.length - 1].id : 0;

    const cursoConId: Curso = {
      ...nuevoCurso,
      id: ultimoId + 1,
    };

    this.cursos = [...this.cursos, cursoConId];
  }

  // Elimina de la lista local el curso cuyo id coincide con el recibido desde ListaCursos
  eliminarCurso(id: number): void {
    this.cursos = this.cursos.filter((curso) => curso.id !== id);
  }
}
