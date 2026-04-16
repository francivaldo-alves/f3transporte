export type StatusVeiculo = 'REGULAR' | 'APREENDIDO';

export interface Veiculo {
  id: number;
  marca: string;
  modelo: string;
  placa: string;
  status: StatusVeiculo;
  dataCadastro: string;
  dataApreensao: string | null;
  proprietario: {
    id: number;
    nome: string;
  };
}

export interface VeiculoRequest {
  proprietarioId: number;
  marca: string;
  modelo: string;
  placa: string;
}

export interface VeiculoAtualizarRequest extends VeiculoRequest {
  status: StatusVeiculo;
}
