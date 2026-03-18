import { HTTPError } from "ky";
import { api } from "./api";
import type {
    DashboardResumo,
    Movimentacao,
    MovimentacaoPayload,
    Produto,
    ProdutoPayload,
} from "../types/estoque";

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

export async function listarMovimentacoes(): Promise<Movimentacao[]> {
    return api.get("movimentacoes/").json<Movimentacao[]>();
}

export async function criarMovimentacao(data: MovimentacaoPayload): Promise<Movimentacao> {
    return api.post("movimentacoes/", { json: data }).json<Movimentacao>();
}

export async function getApiErrorMessage(error: unknown): Promise<string> {
    if (error instanceof HTTPError) {
        try {
            const data = await error.response.clone().json<{
                detail?: string;
                non_field_errors?: string[];
                [key: string]: unknown;
            }>();

            if (typeof data.detail === "string") {
                return data.detail;
            }

            if (Array.isArray(data.non_field_errors) && data.non_field_errors.length > 0) {
                return data.non_field_errors[0];
            }

            const firstKey = Object.keys(data).find((key) => Array.isArray(data[key]));
            if (firstKey) {
                const value = data[firstKey];
                if (Array.isArray(value) && value.length > 0) {
                    return String(value[0]);
                }
            }
        } catch {
            return "Erro ao processar a resposta da API.";
        }

        return `Erro HTTP ${error.response.status}`;
    }

    return "Ocorreu um erro inesperado.";
}
