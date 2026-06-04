import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { catchError, of, timeout } from 'rxjs';
import { Recomendador } from '../servicios/recomendador';

@Component({
  selector: 'app-peliculas',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './peliculas.component.html',
  styleUrls: ['./peliculas.component.css']
})
export class PeliculasComponent implements OnInit {

  cargando = true;
  modalVisible = false;

  peliculaSeleccionada: any = null;
  busqueda = '';
  secciones: any[] = [];

  constructor(
    private recomendador: Recomendador,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarInicio();
  }

  actualizarVista(): void {
    setTimeout(() => {
      this.cdr.detectChanges();
    }, 0);
  }

  cargarInicio(): void {
    this.cargando = true;
    this.modalVisible = false;
    this.busqueda = '';
    this.secciones = [];
    this.peliculaSeleccionada = null;
    this.actualizarVista();

    this.recomendador.getPeliculas().pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error al cargar películas:', err);
        return of([]);
      })
    ).subscribe((peliculas: any) => {
      const lista = Array.isArray(peliculas) ? peliculas : [];

      this.secciones = [
        {
          titulo: 'Todas las películas',
          peliculas: lista
        }
      ];

      this.peliculaSeleccionada = lista.length > 0 ? lista[0] : null;
      this.cargando = false;
      this.actualizarVista();

      this.cargarSeccionesExtras();
    });
  }

  cargarSeccionesExtras(): void {
    this.recomendador.getTendencias().pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error tendencias:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      this.agregarSeccion('Tendencias ahora', data);
    });

    this.recomendador.getPorGenero('Action').pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error acción:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      this.agregarSeccion('Acción', data);
    });

    this.recomendador.getPorGenero('Adventure').pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error aventura:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      this.agregarSeccion('Aventura', data);
    });

    this.recomendador.getPorGenero('Science Fiction').pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error ciencia ficción:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      this.agregarSeccion('Ciencia ficción', data);
    });

    this.recomendador.getPorGenero('Horror').pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error terror:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      this.agregarSeccion('Terror', data);
    });

    this.recomendador.getPorGenero('Comedy').pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error comedia:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      this.agregarSeccion('Comedia', data);
    });

    this.recomendador.getMejorCalificadas().pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error mejor calificadas:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      this.agregarSeccion('Mejor calificadas', data);
    });
  }

  agregarSeccion(titulo: string, peliculas: any): void {
    const lista = Array.isArray(peliculas) ? peliculas : [];

    if (lista.length === 0) return;

    this.secciones = [
      ...this.secciones,
      {
        titulo: titulo,
        peliculas: lista
      }
    ];

    this.actualizarVista();
  }

  seleccionarPelicula(peli: any): void {
    this.peliculaSeleccionada = peli;
    this.actualizarVista();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  abrirModal(peli: any): void {
    this.peliculaSeleccionada = peli;
    this.modalVisible = true;
    this.actualizarVista();
  }

  cerrarModal(): void {
    this.modalVisible = false;
    this.actualizarVista();
  }

  mostrarSimilares(peli: any): void {
    this.cargando = true;
    this.secciones = [];
    this.peliculaSeleccionada = peli;
    this.actualizarVista();

    this.recomendador.getSimilares(peli.titulo).pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error similares:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      const lista = Array.isArray(data) ? data : [];

      this.secciones = [
        {
          titulo: 'Películas similares a ' + peli.titulo,
          peliculas: lista
        }
      ];

      this.peliculaSeleccionada = lista.length > 0 ? lista[0] : peli;
      this.cargando = false;
      this.actualizarVista();
    });
  }

  buscarPeliculas(): void {
    const texto = this.busqueda.trim();

    if (texto === '') {
      this.cargarInicio();
      return;
    }

    this.cargando = true;
    this.secciones = [];
    this.peliculaSeleccionada = null;
    this.actualizarVista();

    this.recomendador.buscar(texto).pipe(
      timeout(8000),
      catchError(err => {
        console.error('Error búsqueda:', err);
        return of([]);
      })
    ).subscribe((data: any) => {
      const lista = Array.isArray(data) ? data : [];

      this.secciones = [
        {
          titulo: 'Resultados para: ' + texto,
          peliculas: lista
        }
      ];

      this.peliculaSeleccionada = lista.length > 0 ? lista[0] : null;
      this.cargando = false;
      this.actualizarVista();
    });
  }

  reproducir(): void {
    if (!this.peliculaSeleccionada) return;

    window.open(
      'https://www.youtube.com/results?search_query=' +
      encodeURIComponent(this.peliculaSeleccionada.titulo + ' trailer español'),
      '_blank'
    );
  }

  moverCarrusel(carrusel: HTMLElement, direccion: number): void {
    carrusel.scrollBy({
      left: direccion * 700,
      behavior: 'smooth'
    });
  }
}