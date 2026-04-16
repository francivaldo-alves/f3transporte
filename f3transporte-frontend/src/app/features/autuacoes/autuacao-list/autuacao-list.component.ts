import { Component, inject, input, output, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AutuacaoService } from '../../../core/services/autuacao.service';
import { ToastService } from '../../../shared/services/toast.service';
import { Autuacao } from '../../../core/models/autuacao.model';
import { Veiculo } from '../../../core/models/veiculo.model';

@Component({
  selector: 'app-autuacao-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './autuacao-list.component.html',
  styleUrl: './autuacao-list.component.css'
})
export class AutuacaoListComponent implements OnInit {
  private service = inject(AutuacaoService);
  private toast   = inject(ToastService);
  private fb      = inject(FormBuilder);

  veiculo   = input.required<Veiculo>();
  fechado   = output<void>();

  loading     = signal(true);
  salvando    = signal(false);
  autuacoes   = signal<Autuacao[]>([]);
  showForm    = signal(false);

  form = this.fb.group({
    descricao:  ['', [Validators.required, Validators.minLength(5)]],
    valorMulta: [null as number | null, [Validators.required, Validators.min(0.01)]]
  });

  get descricao()  { return this.form.get('descricao')!; }
  get valorMulta() { return this.form.get('valorMulta')!; }

  ngOnInit() { this.carregar(); }

  carregar() {
    this.loading.set(true);
    this.service.listar(this.veiculo().id).subscribe({
      next:  data => { this.autuacoes.set(data); this.loading.set(false); },
      error: ()   => this.loading.set(false)
    });
  }

  abrirForm()  { this.showForm.set(true);  this.form.reset(); }
  fecharForm() { this.showForm.set(false); this.form.reset(); }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.salvando.set(true);
    const raw = this.form.getRawValue();
    this.service.registrar(this.veiculo().id, {
      descricao:  raw.descricao!,
      valorMulta: raw.valorMulta!
    }).subscribe({
      next: () => {
        this.toast.success('Autuação registrada!');
        this.fecharForm();
        this.carregar();
        this.salvando.set(false);
      },
      error: () => this.salvando.set(false)
    });
  }

  fechar() { this.fechado.emit(); }

  totalMultas() {
    return this.autuacoes().reduce((acc, a) => acc + Number(a.valorMulta), 0);
  }
}
