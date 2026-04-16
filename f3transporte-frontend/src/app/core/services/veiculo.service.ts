import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Veiculo, VeiculoRequest, VeiculoAtualizarRequest } from '../models/veiculo.model';

const API = 'http://localhost:8080/veiculos';

@Injectable({ providedIn: 'root' })
export class VeiculoService {
  private http = inject(HttpClient);

  listar(): Observable<Veiculo[]> {
    return this.http.get<Veiculo[]>(API);
  }

  buscar(id: number): Observable<Veiculo> {
    return this.http.get<Veiculo>(`${API}/${id}`);
  }

  criar(data: VeiculoRequest): Observable<Veiculo> {
    return this.http.post<Veiculo>(API, data);
  }

  atualizar(id: number, data: VeiculoAtualizarRequest): Observable<Veiculo> {
    return this.http.put<Veiculo>(`${API}/${id}`, data);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/${id}`);
  }

  apreender(id: number): Observable<void> {
    return this.http.put<void>(`${API}/${id}/apreensao`, {});
  }

  removerApreensao(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/${id}/apreensao`);
  }
}

