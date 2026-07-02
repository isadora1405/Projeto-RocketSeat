export type StatusType = 'Aprovado' | 'Rascunho' | 'Enviado' | 'Recusado';

export interface StatusProps {
  type: StatusType;
}