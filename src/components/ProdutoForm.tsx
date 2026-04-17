import { useEffect, useState } from "react";
import { Paper, Typography, Stack, Grid } from "@mui/material";
import type { Produto, ProdutoPayload } from "../types/estoque";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";

interface ProdutoFormProps {
  produtoEdicao: Produto | null;
  onSubmit: (data: ProdutoPayload) => Promise<void>;
  onCancelar: () => void;
}

export default function ProdutoForm({
  produtoEdicao,
  onSubmit,
  onCancelar,
}: ProdutoFormProps) {
  const [form, setForm] = useState<ProdutoPayload>({
    nome: "",
    sku: "",
    quantidade_estoque: 0,
    estoque_minimo: 5,
  });
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (produtoEdicao) {
      setForm({
        nome: produtoEdicao.nome,
        sku: produtoEdicao.sku,
        quantidade_estoque: produtoEdicao.quantidade_estoque,
        estoque_minimo: produtoEdicao.estoque_minimo,
      });
      return;
    }

    setForm({
      nome: "",
      sku: "",
      quantidade_estoque: 0,
      estoque_minimo: 5,
    });
  }, [produtoEdicao]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "quantidade_estoque" || name === "estoque_minimo" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSalvando(true);

    try {
      await onSubmit(form);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }} aria-busy={salvando}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        {produtoEdicao ? "Editar produto" : "Cadastrar produto"}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        Preencha os dados do produto
      </Typography>

      <Stack component="form" onSubmit={handleSubmit} spacing={2} sx={{ mt: 2 }}>
        <Input
          name="nome"
          value={form.nome}
          onChange={handleChange}
          placeholder="Nome do produto"
          required
          disabled={salvando}
        />

        <Input
          name="sku"
          value={form.sku}
          onChange={handleChange}
          placeholder="SKU"
          required
          disabled={salvando}
        />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Input
              name="quantidade_estoque"
              type="number"
              min={0}
              value={form.quantidade_estoque}
              onChange={handleChange}
              placeholder="Qtd em estoque"
              required
              disabled={salvando}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Input
              name="estoque_minimo"
              type="number"
              min={0}
              value={form.estoque_minimo}
              onChange={handleChange}
              placeholder="Estoque mínimo"
              required
              disabled={salvando}
            />
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1}>
          <Button type="submit" loading={salvando} fullWidth>
            {salvando ? "Salvando..." : produtoEdicao ? "Atualizar produto" : "Salvar produto"}
          </Button>

          {produtoEdicao && (
            <Button type="button" onClick={onCancelar} variant="secondary" color="inherit">
              Cancelar
            </Button>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}
