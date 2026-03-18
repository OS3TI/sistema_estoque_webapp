export interface Produto {
  id: number;
  nome: string;
  sku: string;
  quantidade_estoque: number;
  estoque_minimo: number;
  estoque_baixo: boolean;
  criado_em: string;
  atualizado_em: string;
}

export interface ProdutoPayload {
  nome: string;
  sku: string;
  quantidade_estoque: number;
  estoque_minimo: number;
}

export interface DashboardResumo {
  total_produtos: number;
  total_itens: number;
  total_alertas: number;
}

export type TipoMovimentacao = "entrada" | "saida";

export interface Movimentacao {
  id: number;
  produto: number;
  produto_nome: string;
  tipo: TipoMovimentacao;
  quantidade: number;
  observacao?: string | null;
  criado_em: string;
}

export interface MovimentacaoPayload {
  produto: number;
  tipo: TipoMovimentacao;
  quantidade: number;
  observacao?: string;
}
