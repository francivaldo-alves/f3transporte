import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Autuacao, AutuacaoRequest } from '../models/autuacao.model';

const API = 'http://localhost:8080/veiculos';

@Injectable({ providedIn: 'root' })
export class AutuacaoService {
  private http = inject(HttpClient);

  listar(veiculoId: number): Observable<Autuacao[]> {
    return this.http.get<Autuacao[]>(`${API}/${veiculoId}/autuacoes`);
  }

  registrar(veiculoId: number, data: AutuacaoRequest): Observable<Autuacao> {
    return this.http.post<Autuacao>(`${API}/${veiculoId}/autuacoes`, data);
  }
}
