import { AppBar, Toolbar, Container, Box, Typography } from "@mui/material";
import { Button } from "./ui/Button";

interface HeaderProps {
  onNovoProduto: () => void;
}

export default function Header({ onNovoProduto }: HeaderProps) {
  return (
    <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ py: 1.5, display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
              Django + React TS
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 0.2 }}>
              Mini Sistema de Estoque
            </Typography>
          </Box>

          <Button onClick={onNovoProduto}>+ Cadastrar produto</Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
