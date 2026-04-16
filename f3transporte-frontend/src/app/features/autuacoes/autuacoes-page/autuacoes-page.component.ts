import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VeiculoService } from '../../../core/services/veiculo.service';
import { AutuacaoService } from '../../../core/services/autuacao.service';
import { ToastService } from '../../../shared/services/toast.service';
import { Veiculo } from '../../../core/models/veiculo.model';
import { Autuacao } from '../../../core/models/autuacao.model';
import { AutuacaoListComponent } from '../autuacao-list/autuacao-list.component';

@Component({
  selector: 'app-autuacoes-page',
  standalone: true,
  imports: [CommonModule, FormsModule, AutuacaoListComponent],
  templateUrl: './autuacoes-page.component.html',
  styleUrl: './autuacoes-page.component.css'
})
export class AutuacoesPageComponent implements OnInit {
  private veiculoService  = inject(VeiculoService);
  private toast           = inject(ToastService);

  loading  = signal(true);
  veiculos = signal<Veiculo[]>([]);
  filtro   = signal('');
  selecionado = signal<Veiculo | null>(null);

  get veiculosFiltrados() {
    const f = this.filtro().toLowerCase().trim();
    return this.veiculos().filter(v =>
      !f || [v.placa, v.marca, v.modelo, v.proprietario.nome].some(s => s.toLowerCase().includes(f))
    );
  }

  ngOnInit() {
    this.veiculoService.listar().subscribe({
      next: data => { this.veiculos.set(data); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  selecionar(v: Veiculo) { this.selecionado.set(v); }
  fecharPainel()         { this.selecionado.set(null); }
}
