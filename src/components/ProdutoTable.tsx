import { Paper, Stack, Typography, Table, TableHead, TableRow, TableCell, TableBody, Chip, TableContainer, Box } from "@mui/material";
import type { Produto } from "../types/estoque";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";

interface ProdutoTableProps {
  produtos: Produto[];
  busca: string;
  filtroStatus: "todos" | "normal" | "baixo";
  onBuscaChange: (value: string) => void;
  onFiltroStatusChange: (value: "todos" | "normal" | "baixo") => void;
  onEditar: (produto: Produto) => void;
  onExcluir: (produtoId: number) => Promise<void>;
}

export default function ProdutoTable({
  produtos,
  busca,
  filtroStatus,
  onBuscaChange,
  onFiltroStatusChange,
  onEditar,
  onExcluir,
}: ProdutoTableProps) {
  return (
    <Box sx={{ gridColumn: { lg: "span 8" } }}>
      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Produtos
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Busca, listagem e controle de estoque
            </Typography>
          </Box>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <Input
              value={busca}
              onChange={(e) => onBuscaChange((e.target as HTMLInputElement).value)}
              placeholder="Buscar por nome..."
            />
            <Select
              value={filtroStatus}
              onChange={(e) => onFiltroStatusChange((e.target as HTMLSelectElement).value as "todos" | "normal" | "baixo")}
            >
              <option value="todos">Todos</option>
              <option value="normal">Estoque normal</option>
              <option value="baixo">Estoque baixo</option>
            </Select>
          </Stack>
        </Stack>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Produto</TableCell>
                <TableCell>SKU</TableCell>
                <TableCell>Estoque</TableCell>
                <TableCell>Mínimo</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {produtos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <Typography variant="body2" color="text.secondary">
                      Nenhum produto encontrado.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}

              {produtos.map((produto) => (
                <TableRow key={produto.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{produto.nome}</TableCell>
                  <TableCell color="text.secondary">{produto.sku}</TableCell>
                  <TableCell>{produto.quantidade_estoque}</TableCell>
                  <TableCell>{produto.estoque_minimo}</TableCell>
                  <TableCell>
                    <Chip
                      label={produto.estoque_baixo ? "Estoque baixo" : "Normal"}
                      color={produto.estoque_baixo ? "error" : "success"}
                      variant="outlined"
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <Button variant="secondary" size="sm" onClick={() => onEditar(produto)}>
                        Editar
                      </Button>
                      <Button variant="ghost" color="error" size="sm" onClick={() => onExcluir(produto.id)}>
                        Excluir
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
