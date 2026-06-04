import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Recomendador {

  private baseURL = 'http://127.0.0.1:8001';

  constructor(private http: HttpClient) {}

  getRecomendaciones(gustos: string[]): Observable<any> {
    return this.http.post(`${this.baseURL}/recomendar`, {
      gustos: gustos
    });
  }

  getSimilares(titulo: string): Observable<any> {
    return this.http.post(`${this.baseURL}/similar`, {
      titulo: titulo
    });
  }

  getPeliculas(): Observable<any> {
    return this.http.get(`${this.baseURL}/peliculas`);
  }

  getTendencias(): Observable<any> {
    return this.http.get(`${this.baseURL}/tendencias`);
  }

  getMejorCalificadas(): Observable<any> {
    return this.http.get(`${this.baseURL}/mejor-calificadas`);
  }

  getPorGenero(genero: string): Observable<any> {
    return this.http.get(`${this.baseURL}/genero/${encodeURIComponent(genero)}`);
  }

  buscar(q: string): Observable<any> {
    return this.http.get(`${this.baseURL}/buscar?q=${encodeURIComponent(q)}`);
  }
}