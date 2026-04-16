import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProprietarioService } from '../../core/services/proprietario.service';
import { VeiculoService } from '../../core/services/veiculo.service';
import { AutuacaoService } from '../../core/services/autuacao.service';
import { Veiculo } from '../../core/models/veiculo.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  private propService  = inject(ProprietarioService);
  private veicService  = inject(VeiculoService);
  private autuService  = inject(AutuacaoService);

  loading       = signal(true);
  proprietarios = signal<any[]>([]);
  veiculos      = signal<Veiculo[]>([]);
  totalAutuacoesVal = signal(0);

  totalProprietarios  = computed(() => this.proprietarios().length);
  totalVeiculos       = computed(() => this.veiculos().length);
  veiculosRegulares   = computed(() => this.veiculos().filter(v => v.status === 'REGULAR').length);
  veiculosApreendidos = computed(() => this.veiculos().filter(v => v.status === 'APREENDIDO').length);
  ultimosVeiculos     = computed(() => [...this.veiculos()].reverse().slice(0, 6));
  totalAutuacoes      = computed(() => this.totalAutuacoesVal());

  ngOnInit() {
    this.propService.listar().subscribe({ next: p => this.proprietarios.set(p), error: () => {} });
    this.veicService.listar().subscribe({
      next: veiculos => {
        this.veiculos.set(veiculos);
        this.loading.set(false);
        // Carrega total de autuações para todos os veículos apreendidos
        this.carregarTotalAutuacoes(veiculos.map(v => v.id));
      },
      error: () => this.loading.set(false)
    });
  }

  private carregarTotalAutuacoes(ids: number[]) {
    if (ids.length === 0) return;
    let total = 0;
    let restante = ids.length;
    ids.forEach(id => {
      this.autuService.listar(id).subscribe({
        next: autuacoes => {
          total += autuacoes.length;
          restante--;
          if (restante === 0) this.totalAutuacoesVal.set(total);
        },
        error: () => { restante--; if (restante === 0) this.totalAutuacoesVal.set(total); }
      });
    });
  }
}
