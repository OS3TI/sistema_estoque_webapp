import { Paper, Typography, Stack, Chip, Alert } from "@mui/material";
import type { Movimentacao } from "../types/estoque";

interface UltimasMovimentacoesProps {
  movimentacoes: Movimentacao[];
}

function formatarData(dataIso: string) {
  return new Date(dataIso).toLocaleDateString("pt-BR");
}

export default function UltimasMovimentacoes({
  movimentacoes,
}: UltimasMovimentacoesProps) {
  const ultimas = movimentacoes.slice(0, 5);

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Últimas movimentações
      </Typography>

      <Stack spacing={1.5} sx={{ mt: 2 }} aria-live="polite">
        {ultimas.length === 0 && (
          <Alert severity="info" variant="outlined">
            Nenhuma movimentação registrada.
          </Alert>
        )}

        {ultimas.map((item) => (
          <Paper key={item.id} variant="outlined" sx={{ p: 2 }}>
            <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
              <div>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  {item.produto_nome}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.tipo === "entrada" ? "Entrada" : "Saída"} em {formatarData(item.criado_em)}
                </Typography>
              </div>

              <Chip label={`${item.quantidade} un.`} size="small" />
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}
