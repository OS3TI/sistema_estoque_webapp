import { api } from "./api";
import type { Movimentacao, MovimentacaoPayload } from "../types/estoque";

export async function listarMovimentacoes(): Promise<Movimentacao[]> {
  return api.get("movimentacoes/").json<Movimentacao[]>();
}

export async function criarMovimentacao(data: MovimentacaoPayload): Promise<Movimentacao> {
  return api.post("movimentacoes/", { json: data }).json<Movimentacao>();
}
