import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VeiculoService } from '../../../core/services/veiculo.service';
import { CsvExportService } from '../../../shared/services/csv-export.service';
import { ToastService } from '../../../shared/services/toast.service';
import { Veiculo, StatusVeiculo } from '../../../core/models/veiculo.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { VeiculoFormComponent } from '../veiculo-form/veiculo-form.component';
import { AutuacaoListComponent } from '../../autuacoes/autuacao-list/autuacao-list.component';

type SortCol = 'id' | 'placa' | 'marca' | 'proprietario' | 'status' | 'dataCadastro';
type SortDir = 'asc' | 'desc';

@Component({
  selector: 'app-veiculos-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfirmDialogComponent, VeiculoFormComponent, AutuacaoListComponent],
  templateUrl: './veiculos-list.component.html',
  styleUrl: './veiculos-list.component.css'
})
export class VeiculosListComponent {
  private service = inject(VeiculoService);
  private toast   = inject(ToastService);
  private csv     = inject(CsvExportService);

  loading        = signal(true);
  itens          = signal<Veiculo[]>([]);
  filtro         = signal('');
  filtroStatus   = signal<StatusVeiculo | 'TODOS'>('TODOS');
  showForm       = signal(false);
  editando       = signal<Veiculo | null>(null);
  deletando      = signal<Veiculo | null>(null);
  veiculoAutuacoes = signal<Veiculo | null>(null);

  sortCol = signal<SortCol>('id');
  sortDir = signal<SortDir>('asc');

  lista = computed(() => {
    const status = this.filtroStatus();
    const f = this.filtro().toLowerCase().trim();
    const col = this.sortCol();
    const dir = this.sortDir();

    const filtered = this.itens()
      .filter(v => status === 'TODOS' || v.status === status)
      .filter(v => !f || [v.placa, v.marca, v.modelo, v.proprietario.nome].some(s => s.toLowerCase().includes(f)));

    return filtered.sort((a, b) => {
      let cmp = 0;
      switch (col) {
        case 'id':          cmp = a.id - b.id; break;
        case 'placa':       cmp = a.placa.localeCompare(b.placa, 'pt'); break;
        case 'marca':       cmp = `${a.marca} ${a.modelo}`.localeCompare(`${b.marca} ${b.modelo}`, 'pt'); break;
        case 'proprietario': cmp = a.proprietario.nome.localeCompare(b.proprietario.nome, 'pt'); break;
        case 'status':      cmp = a.status.localeCompare(b.status); break;
        case 'dataCadastro': cmp = new Date(a.dataCadastro).getTime() - new Date(b.dataCadastro).getTime(); break;
      }
      return dir === 'asc' ? cmp : -cmp;
    });
  });

  ngOnInit() { this.carregar(); }

  carregar() {
    this.loading.set(true);
    this.service.listar().subscribe({
      next: data => { this.itens.set(data); this.loading.set(false); },
      error: ()   => this.loading.set(false)
    });
  }

  sort(col: SortCol) {
    if (this.sortCol() === col) {
      this.sortDir.update(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortCol.set(col);
      this.sortDir.set('asc');
    }
  }

  sortIcon(col: SortCol): string {
    if (this.sortCol() !== col) return '↕';
    return this.sortDir() === 'asc' ? '↑' : '↓';
  }

  novo()             { this.editando.set(null);  this.showForm.set(true); }
  editar(v: Veiculo) { this.editando.set(v);     this.showForm.set(true); }
  onSaved()          { this.showForm.set(false);  this.carregar(); }

  confirmarDelete(v: Veiculo) { this.deletando.set(v); }

  excluir() {
    const v = this.deletando();
    if (!v) return;
    this.service.excluir(v.id).subscribe({
      next: () => {
        this.toast.success('Veículo excluído!');
        this.deletando.set(null);
        this.carregar();
      }
    });
  }

  apreender(v: Veiculo) {
    this.service.apreender(v.id).subscribe({
      next: () => { this.toast.success(`Veículo ${v.placa} apreendido!`); this.carregar(); },
      error: () => {}
    });
  }

  liberarApreensao(v: Veiculo) {
    this.service.removerApreensao(v.id).subscribe({
      next: () => { this.toast.success(`Apreensão do veículo ${v.placa} removida!`); this.carregar(); },
      error: () => {}
    });
  }

  abrirAutuacoes(v: Veiculo) { this.veiculoAutuacoes.set(v); }
  fecharAutuacoes()           { this.veiculoAutuacoes.set(null); }

  exportarCsv() {
    const headers = ['ID', 'Placa', 'Marca', 'Modelo', 'Proprietário', 'Status', 'Data Cadastro', 'Data Apreensão'];
    const rows = this.lista().map(v => [
      String(v.id),
      v.placa,
      v.marca,
      v.modelo,
      v.proprietario.nome,
      v.status,
      v.dataCadastro ? new Date(v.dataCadastro).toLocaleDateString('pt-BR') : '',
      v.dataApreensao ? new Date(v.dataApreensao).toLocaleDateString('pt-BR') : ''
    ]);
    this.csv.download('veiculos', headers, rows);
  }
}
