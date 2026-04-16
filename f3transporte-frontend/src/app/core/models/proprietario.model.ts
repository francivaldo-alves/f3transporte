export interface Proprietario {
  id: number;
  nome: string;
  email: string;
  telefone: string;
}

export interface ProprietarioRequest {
  nome: string;
  email: string;
  telefone: string;
}
