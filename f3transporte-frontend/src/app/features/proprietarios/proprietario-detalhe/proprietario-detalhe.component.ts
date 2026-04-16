import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProprietarioService } from '../../../core/services/proprietario.service';
import { VeiculoService } from '../../../core/services/veiculo.service';
import { ToastService } from '../../../shared/services/toast.service';
import { Proprietario } from '../../../core/models/proprietario.model';
import { Veiculo } from '../../../core/models/veiculo.model';
import { ProprietarioFormComponent } from '../proprietario-form/proprietario-form.component';
import { AutuacaoListComponent } from '../../autuacoes/autuacao-list/autuacao-list.component';

@Component({
  selector: 'app-proprietario-detalhe',
  standalone: true,
  imports: [CommonModule, RouterLink, ProprietarioFormComponent, AutuacaoListComponent],
  templateUrl: './proprietario-detalhe.component.html',
  styleUrl: './proprietario-detalhe.component.css'
})
export class ProprietarioDetalheComponent implements OnInit {
  private route     = inject(ActivatedRoute);
  private router    = inject(Router);
  private propSvc   = inject(ProprietarioService);
  private veicSvc   = inject(VeiculoService);
  private toast     = inject(ToastService);

  loading           = signal(true);
  proprietario      = signal<Proprietario | null>(null);
  todosVeiculos     = signal<Veiculo[]>([]);
  showEditForm      = signal(false);
  veiculoAutuacoes  = signal<Veiculo | null>(null);

  veiculos = computed(() =>
    this.todosVeiculos().filter(v => v.proprietario.id === this.proprietario()?.id)
  );

  totalRegulares   = computed(() => this.veiculos().filter(v => v.status === 'REGULAR').length);
  totalApreendidos = computed(() => this.veiculos().filter(v => v.status === 'APREENDIDO').length);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.carregarDados(id);
  }

  private carregarDados(id: number) {
    this.loading.set(true);
    this.propSvc.buscar(id).subscribe({
      next: p => {
        this.proprietario.set(p);
        this.veicSvc.listar().subscribe({
          next: vs => { this.todosVeiculos.set(vs); this.loading.set(false); },
          error: ()  => this.loading.set(false)
        });
      },
      error: () => {
        this.toast.error('Proprietário não encontrado.');
        this.router.navigate(['/proprietarios']);
      }
    });
  }

  onSaved() {
    this.showEditForm.set(false);
    const id = this.proprietario()!.id;
    this.carregarDados(id);
  }

  abrirAutuacoes(v: Veiculo)  { this.veiculoAutuacoes.set(v); }
  fecharAutuacoes()            { this.veiculoAutuacoes.set(null); }
  voltar()                     { this.router.navigate(['/proprietarios']); }
}
