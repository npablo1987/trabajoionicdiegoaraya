import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServicioDeImagenesService {

  private apiUrl = 'https://api.misitio.com/imagenes';

  constructor(private http: HttpClient) { }

  cargarImagenes(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  obtenerImagenes(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}