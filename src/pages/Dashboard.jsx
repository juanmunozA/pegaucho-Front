import React from "react";
import useAuth from "../auth/useAuth";
import { Typography, Card, CardContent, Grid } from "@mui/material";
import TemplateLayout from "../components/TemplateLayout";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <TemplateLayout>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Typography variant="subtitle1">Bienvenido, {user?.username} — Rol: {user?.role}</Typography>
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Card><CardContent><Typography>Resumen de Producción</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card><CardContent><Typography>Alertas y Notificaciones</Typography></CardContent></Card>
        </Grid>
      </Grid>
    </TemplateLayout>
  );
}
