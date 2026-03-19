import { api } from "./api";
import type { Produto, ProdutoPayload, DashboardResumo } from "../types/estoque";

interface ListarProdutosParams {
  busca?: string;
  estoque_baixo?: boolean;
}

export async function listarProdutos(params?: ListarProdutosParams): Promise<Produto[]> {
  return api
    .get("produtos/", {
      searchParams: {
        busca: params?.busca || undefined,
        estoque_baixo: params?.estoque_baixo ? "true" : undefined,
      },
    })
    .json<Produto[]>();
}

export async function obterDashboard(): Promise<DashboardResumo> {
  return api.get("produtos/dashboard/").json<DashboardResumo>();
}

export async function criarProduto(data: ProdutoPayload): Promise<Produto> {
  return api.post("produtos/", { json: data }).json<Produto>();
}

export async function editarProduto(id: number, data: ProdutoPayload): Promise<Produto> {
  return api.put(`produtos/${id}/`, { json: data }).json<Produto>();
}

export async function excluirProduto(id: number): Promise<void> {
  await api.delete(`produtos/${id}/`);
}
