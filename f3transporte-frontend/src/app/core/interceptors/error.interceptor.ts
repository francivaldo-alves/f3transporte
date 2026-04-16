import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../../shared/services/toast.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Erro inesperado. Tente novamente.';
      if (error.status === 0) {
        message = 'Sem conexão com o servidor.';
      } else if (error.status === 404) {
        message = 'Recurso não encontrado.';
      } else if (error.status === 400) {
        message = error.error?.message ?? 'Dados inválidos.';
      } else if (error.status === 409) {
        message = error.error?.message ?? 'Recurso em uso e não pode ser excluído.';
      } else if (error.status >= 500) {
        message = 'Erro interno do servidor.';
      }
      toast.error(message);
      return throwError(() => error);
    })
  );
};
