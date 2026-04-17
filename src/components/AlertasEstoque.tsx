import { Paper, Box, Typography, Chip, Alert } from "@mui/material";
import type { Produto } from "../types/estoque";

interface AlertasEstoqueProps {
  produtos: Produto[];
}

export default function AlertasEstoque({ produtos }: AlertasEstoqueProps) {
  const alertas = produtos.filter((produto) => produto.estoque_baixo);

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
      <Box sx={{ mb: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Box>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
            Alertas
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Produtos abaixo do mínimo
          </Typography>
        </Box>

        <Chip label={`${alertas.length} alertas`} color="error" variant="outlined" aria-live="polite" />
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {alertas.length === 0 && (
          <Alert severity="info" variant="outlined">
            Nenhum alerta no momento.
          </Alert>
        )}

        {alertas.map((produto) => (
          <Paper key={produto.id} variant="outlined" sx={{ p: 2, borderColor: "error.light", bgcolor: "error.lighter" as any }}>
            <Typography variant="subtitle2" color="error.main" sx={{ fontWeight: 600 }}>
              {produto.nome}
            </Typography>
            <Typography variant="body2" color="error.main" sx={{ mt: 0.5 }}>
              Estoque atual: {produto.quantidade_estoque} • Mínimo: {produto.estoque_minimo}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Paper>
  );
}
