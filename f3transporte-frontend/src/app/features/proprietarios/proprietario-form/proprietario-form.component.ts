import { Component, inject, input, output, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProprietarioService } from '../../../core/services/proprietario.service';
import { ToastService } from '../../../shared/services/toast.service';
import { Proprietario } from '../../../core/models/proprietario.model';

@Component({
  selector: 'app-proprietario-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './proprietario-form.component.html',
  styleUrl: './proprietario-form.component.css'
})
export class ProprietarioFormComponent implements OnInit {
  private service = inject(ProprietarioService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  proprietario = input<Proprietario | null>(null);
  saved = output<void>();
  cancelled = output<void>();

  loading = signal(false);

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefone: ['', [Validators.required, Validators.minLength(8)]]
  });

  get isEdicao() { return !!this.proprietario(); }
  get nome() { return this.form.get('nome')!; }
  get email() { return this.form.get('email')!; }
  get telefone() { return this.form.get('telefone')!; }

  ngOnInit() {
    const p = this.proprietario();
    if (p) {
      this.form.patchValue({ nome: p.nome, email: p.email, telefone: p.telefone });
    }
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    const data = this.form.value as { nome: string; email: string; telefone: string };
    const p = this.proprietario();

    const req$ = p
      ? this.service.atualizar(p.id, data)
      : this.service.criar(data);

    req$.subscribe({
      next: () => {
        this.toast.success(p ? 'Proprietário atualizado!' : 'Proprietário cadastrado!');
        this.saved.emit();
      },
      error: () => this.loading.set(false)
    });
  }

  onCancel() { this.cancelled.emit(); }
}
