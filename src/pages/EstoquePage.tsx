import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Box, Grid, Paper, Typography, Alert } from "@mui/material";
import AlertasEstoque from "../components/AlertasEstoque";
import DashboardCards from "../components/DashboardCards";
import Header from "../components/Header";
import MovimentacaoForm from "../components/MovimentacaoForm";
import ProdutoForm from "../components/ProdutoForm";
import ProdutoTable from "../components/ProdutoTable";
import UltimasMovimentacoes from "../components/UltimasMovimentacoes";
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
import { Container } from "../components/layouts/Container";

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

  const carregarTudo = useCallback(async () => {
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
  }, [busca, filtroStatus]);

  useEffect(() => {
    void carregarTudo();
  }, [carregarTudo]);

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
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary" }}>
      <Header onNovoProduto={handleNovoProduto} />

      <Container as="main" busy={loading}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <DashboardCards dashboard={dashboard} />
          </Grid>

          {(erro || mensagem) && (
            <Grid item xs={12} aria-live="polite">
              {erro && (
                <Alert severity="error" variant="outlined" role="alert">
                  {erro}
                </Alert>
              )}
              {!erro && mensagem && (
                <Alert severity="success" variant="outlined" role="status">
                  {mensagem}
                </Alert>
              )}
            </Grid>
          )}

          {loading ? (
            <Grid item xs={12}>
              <Paper variant="outlined" sx={{ p: 4, textAlign: "center" }} role="status" aria-live="polite">
                <Typography color="text.secondary">Carregando dados...</Typography>
              </Paper>
            </Grid>
          ) : (
            <>
              <Grid item xs={12} lg={8}>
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
              </Grid>

              <Grid item xs={12} lg={4}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <div ref={formRef}>
                    <ProdutoForm
                      produtoEdicao={produtoEdicao}
                      onSubmit={handleSalvarProduto}
                      onCancelar={() => setProdutoEdicao(null)}
                    />
                  </div>

                  <MovimentacaoForm produtos={produtos} onSubmit={handleSalvarMovimentacao} />

                  <AlertasEstoque produtos={produtosParaAlerta} />

                  <UltimasMovimentacoes movimentacoes={movimentacoes} />
                </Box>
              </Grid>
            </>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
