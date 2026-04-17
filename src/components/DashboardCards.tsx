import { Grid, Paper, Typography } from "@mui/material";
import type { DashboardResumo } from "../types/estoque";

interface DashboardCardsProps {
  dashboard: DashboardResumo;
}

export default function DashboardCards({ dashboard }: DashboardCardsProps) {
  return (
    <Grid item xs={12} aria-live="polite">
      <Grid container spacing={2}>
        <Grid item xs={12} md={6} xl={4}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Total de produtos
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, fontWeight: 700 }}>
              {dashboard.total_produtos}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6} xl={4}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Itens em estoque
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, fontWeight: 700 }}>
              {dashboard.total_itens}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6} xl={4}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Estoque baixo
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, fontWeight: 700, color: "error.main" }}>
              {dashboard.total_alertas}
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Grid>
  );
}
