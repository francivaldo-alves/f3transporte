import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProprietarioService } from '../../../core/services/proprietario.service';
import { CsvExportService } from '../../../shared/services/csv-export.service';
import { ToastService } from '../../../shared/services/toast.service';
import { Proprietario } from '../../../core/models/proprietario.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ProprietarioFormComponent } from '../proprietario-form/proprietario-form.component';

type SortCol = 'id' | 'nome' | 'email' | 'telefone';
type SortDir = 'asc' | 'desc';

@Component({
  selector: 'app-proprietarios-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfirmDialogComponent, ProprietarioFormComponent],
  templateUrl: './proprietarios-list.component.html',
  styleUrl: './proprietarios-list.component.css'
})
export class ProprietariosListComponent {
  private service = inject(ProprietarioService);
  private toast   = inject(ToastService);
  private csv     = inject(CsvExportService);
  private router  = inject(Router);

  loading    = signal(true);
  itens      = signal<Proprietario[]>([]);
  filtro     = signal('');
  showForm   = signal(false);
  editando   = signal<Proprietario | null>(null);
  deletando  = signal<Proprietario | null>(null);

  sortCol = signal<SortCol>('id');
  sortDir = signal<SortDir>('asc');

  lista = computed(() => {
    const f = this.filtro().toLowerCase().trim();
    const col = this.sortCol();
    const dir = this.sortDir();

    const filtered = f
      ? this.itens().filter(p =>
          p.nome.toLowerCase().includes(f) ||
          p.email.toLowerCase().includes(f) ||
          (p.telefone ?? '').toLowerCase().includes(f)
        )
      : [...this.itens()];

    return filtered.sort((a, b) => {
      let va = String(a[col] ?? '');
      let vb = String(b[col] ?? '');
      if (col === 'id') {
        return dir === 'asc' ? a.id - b.id : b.id - a.id;
      }
      return dir === 'asc' ? va.localeCompare(vb, 'pt') : vb.localeCompare(va, 'pt');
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

  novo()           { this.editando.set(null);  this.showForm.set(true); }
  editar(p: Proprietario) { this.editando.set(p); this.showForm.set(true); }
  onSaved()        { this.showForm.set(false); this.carregar(); }
  verDetalhes(p: Proprietario) { this.router.navigate(['/proprietarios', p.id]); }

  confirmarDelete(p: Proprietario) { this.deletando.set(p); }

  excluir() {
    const p = this.deletando();
    if (!p) return;
    this.service.excluir(p.id).subscribe({
      next: () => {
        this.toast.success('Proprietário excluído!');
        this.deletando.set(null);
        this.carregar();
      }
    });
  }

  exportarCsv() {
    const headers = ['ID', 'Nome', 'Email', 'Telefone'];
    const rows = this.lista().map(p => [
      String(p.id), p.nome, p.email, p.telefone ?? ''
    ]);
    this.csv.download('proprietarios', headers, rows);
  }
}
