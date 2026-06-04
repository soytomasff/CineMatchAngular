import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Recomendador {

  private baseURL = 'http://127.0.0.1:8000'; // URL de tu backend FastAPI

  constructor(private http: HttpClient) { }

  getRecomendaciones(gustos: string[]): Observable<any> {
    const body = {
      "gustos": gustos
    };
    return this.http.post(`${this.baseURL}/recomendar`, body);
  }
}