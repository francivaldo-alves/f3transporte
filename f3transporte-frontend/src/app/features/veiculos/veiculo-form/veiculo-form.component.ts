import { Component, inject, input, output, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { VeiculoService } from '../../../core/services/veiculo.service';
import { ProprietarioService } from '../../../core/services/proprietario.service';
import { ToastService } from '../../../shared/services/toast.service';
import { Veiculo, VeiculoRequest, VeiculoAtualizarRequest } from '../../../core/models/veiculo.model';
import { Proprietario } from '../../../core/models/proprietario.model';

function placaValidator(control: any) {
  const val: string = control.value?.toUpperCase() ?? '';
  const mercosul = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/.test(val);
  const antigo   = /^[A-Z]{3}[0-9]{4}$/.test(val);
  return mercosul || antigo ? null : { placa: true };
}

@Component({
  selector: 'app-veiculo-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './veiculo-form.component.html',
  styleUrl: './veiculo-form.component.css'
})
export class VeiculoFormComponent implements OnInit {
  private veicService = inject(VeiculoService);
  private propService = inject(ProprietarioService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  veiculo = input<Veiculo | null>(null);
  saved = output<void>();
  cancelled = output<void>();

  loading = signal(false);
  proprietarios = signal<Proprietario[]>([]);

  // proprietarioId como string para compatibilidade com <select> + value=""
  form = this.fb.group({
    proprietarioId: ['' as string, Validators.required],
    marca: ['', Validators.required],
    modelo: ['', Validators.required],
    placa: ['', [Validators.required, placaValidator]],
    status: ['REGULAR']
  });

  get isEdicao() { return !!this.veiculo(); }
  get proprietarioId() { return this.form.get('proprietarioId')!; }
  get marca() { return this.form.get('marca')!; }
  get modelo() { return this.form.get('modelo')!; }
  get placa() { return this.form.get('placa')!; }
  get status() { return this.form.get('status')!; }
  get statusValue() { return this.form.getRawValue().status; }

  ngOnInit() {
    this.propService.listar().subscribe({ next: p => this.proprietarios.set(p) });
    const v = this.veiculo();
    if (v) {
      this.form.patchValue({
        proprietarioId: String(v.proprietario.id),
        marca: v.marca,
        modelo: v.modelo,
        placa: v.placa,
        status: v.status
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    const v = this.veiculo();
    const raw = this.form.getRawValue();
    const proprietarioId = Number(raw.proprietarioId);

    if (v) {
      const data: VeiculoAtualizarRequest = {
        proprietarioId,
        marca: raw.marca!,
        modelo: raw.modelo!,
        placa: raw.placa!.toUpperCase(),
        status: raw.status as any
      };
      this.veicService.atualizar(v.id, data).subscribe({
        next: () => { this.toast.success('Veículo atualizado!'); this.saved.emit(); },
        error: () => this.loading.set(false)
      });
    } else {
      const data: VeiculoRequest = {
        proprietarioId,
        marca: raw.marca!,
        modelo: raw.modelo!,
        placa: raw.placa!.toUpperCase()
      };
      this.veicService.criar(data).subscribe({
        next: () => { this.toast.success('Veículo cadastrado!'); this.saved.emit(); },
        error: () => this.loading.set(false)
      });
    }
  }

  onCancel() { this.cancelled.emit(); }
}
