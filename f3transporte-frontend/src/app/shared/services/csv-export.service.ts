import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CsvExportService {

  /**
   * Baixa um arquivo CSV no browser.
   * @param filename  Nome do arquivo (sem extensão)
   * @param headers   Array de strings com os cabeçalhos das colunas
   * @param rows      Array de arrays de strings com os dados
   */
  download(filename: string, headers: string[], rows: string[][]): void {
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const lines = [
      headers.map(escape).join(','),
      ...rows.map(r => r.map(escape).join(','))
    ];
    const csv  = '\uFEFF' + lines.join('\r\n'); // BOM para Excel reconhecer UTF-8
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `${filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
