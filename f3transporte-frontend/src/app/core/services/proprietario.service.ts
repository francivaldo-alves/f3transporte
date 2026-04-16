import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proprietario, ProprietarioRequest } from '../models/proprietario.model';

const API = 'http://localhost:8080/proprietarios';

@Injectable({ providedIn: 'root' })
export class ProprietarioService {
  private http = inject(HttpClient);

  listar(): Observable<Proprietario[]> {
    return this.http.get<Proprietario[]>(API);
  }

  buscar(id: number): Observable<Proprietario> {
    return this.http.get<Proprietario>(`${API}/${id}`);
  }

  criar(data: ProprietarioRequest): Observable<Proprietario> {
    return this.http.post<Proprietario>(API, data);
  }

  atualizar(id: number, data: ProprietarioRequest): Observable<Proprietario> {
    return this.http.put<Proprietario>(`${API}/${id}`, data);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/${id}`);
  }
}
