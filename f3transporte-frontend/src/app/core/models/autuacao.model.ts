export interface Autuacao {
  id: number;
  descricao: string;
  valorMulta: number;
  dataOcorrencia: string;
}

export interface AutuacaoRequest {
  descricao: string;
  valorMulta: number;
}
