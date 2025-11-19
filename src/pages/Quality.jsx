import React, { useState } from "react";
import api from "../api";
import { Typography, TextField, Button, Paper, Box } from "@mui/material";
import TemplateLayout from "../components/TemplateLayout";

export default function Quality() {
  const [batchId, setBatchId] = useState("");
  const [passed, setPassed] = useState(true);
  const [observations, setObservations] = useState("");

  const createInspection = async () => {
    await api.post("/quality/inspections", { batchId, passed, observations });
    setBatchId(""); setObservations("");
  };

  return (
    <TemplateLayout>
      <Typography variant="h4" gutterBottom>Calidad</Typography>
      <Paper sx={{ p:2 }}>
        <Typography variant="h6">Registrar Inspección</Typography>
        <Box sx={{ display: "grid", gap: 1 }}>
          <TextField value={batchId} onChange={(e)=>setBatchId(e.target.value)} placeholder="BatchId" />
          <TextField value={observations} onChange={(e)=>setObservations(e.target.value)} placeholder="Observaciones" />
          <Box sx={{ display: "flex", gap:1 }}>
            <Button variant={passed ? "contained" : "outlined"} onClick={()=>setPassed(true)}>Aprobado</Button>
            <Button variant={!passed ? "contained" : "outlined"} onClick={()=>setPassed(false)}>Rechazado</Button>
            <Button onClick={createInspection} variant="contained">Registrar</Button>
          </Box>
        </Box>
      </Paper>
    </TemplateLayout>
  );
}
