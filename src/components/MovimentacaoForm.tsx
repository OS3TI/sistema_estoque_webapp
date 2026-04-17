import { useState } from "react";
import { Paper, Typography, Stack, Grid } from "@mui/material";
import type { MovimentacaoPayload, Produto } from "../types/estoque";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";

interface MovimentacaoFormProps {
  produtos: Produto[];
  onSubmit: (data: MovimentacaoPayload) => Promise<void>;
}

export default function MovimentacaoForm({
  produtos,
  onSubmit,
}: MovimentacaoFormProps) {
  const [form, setForm] = useState<MovimentacaoPayload>({
    produto: 0,
    tipo: "entrada",
    quantidade: 1,
    observacao: "",
  });
  const [salvando, setSalvando] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "produto" || name === "quantidade" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.produto) {
      return;
    }

    setSalvando(true);

    try {
      await onSubmit(form);
      setForm({
        produto: 0,
        tipo: "entrada",
        quantidade: 1,
        observacao: "",
      });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }} aria-busy={salvando}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Nova movimentação
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        Registrar entrada e saída de produtos
      </Typography>

      <Stack component="form" onSubmit={handleSubmit} spacing={2} sx={{ mt: 2 }}>
        <Select
          name="produto"
          value={form.produto}
          onChange={handleChange}
          required
          disabled={salvando}
        >
          <option value={0}>Selecione o produto</option>
          {produtos.map((produto) => (
            <option key={produto.id} value={produto.id}>
              {produto.nome}
            </option>
          ))}
        </Select>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Select name="tipo" value={form.tipo} onChange={handleChange} disabled={salvando}>
              <option value="entrada">Entrada</option>
              <option value="saida">Saída</option>
            </Select>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Input
              name="quantidade"
              type="number"
              min={1}
              value={form.quantidade}
              onChange={handleChange}
              placeholder="Qtd"
              required
              disabled={salvando}
            />
          </Grid>
        </Grid>

        <Input
          name="observacao"
          value={form.observacao ?? ""}
          onChange={handleChange}
          placeholder="Observação"
          disabled={salvando}
        />

        <Button type="submit" loading={salvando} fullWidth>
          {salvando ? "Salvando..." : "Salvar movimentação"}
        </Button>
      </Stack>
    </Paper>
  );
}
