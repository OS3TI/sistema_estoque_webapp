import { useEffect, useMemo, useRef, useState } from "react";
import AlertasEstoque from "../components/AlertasEstoque";
import DashboardCards from "../components/DashboardCards";
import Header from "../components/Header";
import MovimentacaoForm from "../components/MovimentacaoForm";
import ProdutoForm from "../components/ProdutoForm";
import ProdutoTable from "../components/ProdutoTable";
import UltimasMovimentacoes from "../components/UltimasMovimentacoes";
// import {
//   criarMovimentacao,
//   criarProduto,
//   editarProduto,
//   excluirProduto,
//   getApiErrorMessage,
//   listarMovimentacoes,
//   listarProdutos,
//   obterDashboard,
// } from "../services/estoqueApi";

// import { listarProdutos, obterDashboard, criarProduto, editarProduto, excluirProduto } from "../services/produtos";
// import { listarMovimentacoes, criarMovimentacao } from "../services/movimentacoes";
// import { getApiErrorMessage } from "../services/errors";
import {
  listarProdutos,
  obterDashboard,
  criarProduto,
  editarProduto,
  excluirProduto,
  listarMovimentacoes,
  criarMovimentacao,
  getApiErrorMessage,
} from "../services";

import type {
  DashboardResumo,
  Movimentacao,
  MovimentacaoPayload,
  Produto,
  ProdutoPayload,
} from "../types/estoque";

type FiltroStatus = "todos" | "normal" | "baixo";

export default function EstoquePage() {
  const formRef = useRef<HTMLDivElement | null>(null);

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([]);
  const [dashboard, setDashboard] = useState<DashboardResumo>({
    total_produtos: 0,
    total_itens: 0,
    total_alertas: 0,
  });
  const [produtoEdicao, setProdutoEdicao] = useState<Produto | null>(null);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>("todos");
  const [loading, setLoading] = useState(true);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  async function carregarTudo() {
    setLoading(true);
    setErro("");

    try {
      const estoqueBaixo = filtroStatus === "baixo" ? true : undefined;
      const produtosData =
        filtroStatus === "normal"
          ? await listarProdutos({ busca })
          : await listarProdutos({ busca, estoque_baixo: estoqueBaixo });

      const [dashboardData, movimentacoesData] = await Promise.all([
        obterDashboard(),
        listarMovimentacoes(),
      ]);

      const produtosFiltrados =
        filtroStatus === "normal"
          ? produtosData.filter((produto) => !produto.estoque_baixo)
          : produtosData;

      setProdutos(produtosFiltrados);
      setDashboard(dashboardData);
      setMovimentacoes(movimentacoesData);
    } catch (error) {
      setErro(await getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarTudo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busca, filtroStatus]);

  async function handleSalvarProduto(data: ProdutoPayload) {
    setErro("");
    setMensagem("");

    try {
      if (produtoEdicao) {
        await editarProduto(produtoEdicao.id, data);
        setMensagem("Produto atualizado com sucesso.");
      } else {
        await criarProduto(data);
        setMensagem("Produto cadastrado com sucesso.");
      }

      setProdutoEdicao(null);
      await carregarTudo();
    } catch (error) {
      setErro(await getApiErrorMessage(error));
    }
  }

  async function handleExcluirProduto(produtoId: number) {
    const confirmar = window.confirm("Deseja realmente excluir este produto?");
    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await excluirProduto(produtoId);
      setMensagem("Produto excluído com sucesso.");
      if (produtoEdicao?.id === produtoId) {
        setProdutoEdicao(null);
      }
      await carregarTudo();
    } catch (error) {
      setErro(await getApiErrorMessage(error));
    }
  }

  async function handleSalvarMovimentacao(data: MovimentacaoPayload) {
    setErro("");
    setMensagem("");

    try {
      await criarMovimentacao(data);
      setMensagem("Movimentação registrada com sucesso.");
      await carregarTudo();
    } catch (error) {
      setErro(await getApiErrorMessage(error));
    }
  }

  function handleNovoProduto() {
    setProdutoEdicao(null);
    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const produtosParaAlerta = useMemo(() => {
    return produtos.filter((produto) => produto.estoque_baixo);
  }, [produtos]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header onNovoProduto={handleNovoProduto} />

      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-6 lg:grid-cols-12">
        <DashboardCards dashboard={dashboard} />

        {(erro || mensagem) && (
          <section className="lg:col-span-12">
            {erro && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {erro}
              </div>
            )}

            {!erro && mensagem && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {mensagem}
              </div>
            )}
          </section>
        )}

        {loading ? (
          <section className="lg:col-span-12">
            <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-slate-500">Carregando dados...</p>
            </div>
          </section>
        ) : (
          <>
            <ProdutoTable
              produtos={produtos}
              busca={busca}
              filtroStatus={filtroStatus}
              onBuscaChange={setBusca}
              onFiltroStatusChange={setFiltroStatus}
              onEditar={(produto) => {
                setProdutoEdicao(produto);
                formRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              onExcluir={handleExcluirProduto}
            />

            <aside className="space-y-6 lg:col-span-4">
              <div ref={formRef}>
                <ProdutoForm
                  produtoEdicao={produtoEdicao}
                  onSubmit={handleSalvarProduto}
                  onCancelar={() => setProdutoEdicao(null)}
                />
              </div>

              <MovimentacaoForm
                produtos={produtos}
                onSubmit={handleSalvarMovimentacao}
              />

              <AlertasEstoque produtos={produtosParaAlerta} />

              <UltimasMovimentacoes movimentacoes={movimentacoes} />
            </aside>
          </>
        )}
      </main>
    </div>
  );
}
