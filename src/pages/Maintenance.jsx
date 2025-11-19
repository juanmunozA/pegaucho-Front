import React, { useState } from "react";
import api from "../api";
import { Typography, TextField, Button, Paper, Box } from "@mui/material";
import TemplateLayout from "../components/TemplateLayout";

export default function Maintenance() {
  const [machineId, setMachineId] = useState("");
  const [description, setDescription] = useState("");
  const [orderId, setOrderId] = useState("");

  const createOrder = async () => {
    const res = await api.post("/maintenance/orders", { machineId, description });
    setOrderId(res.data.id);
    setMachineId(""); setDescription("");
  };

  const complete = async () => {
    if (!orderId) return;
    await api.post(`/maintenance/orders/${orderId}/complete`);
    setOrderId("");
  };

  return (
    <TemplateLayout>
      <Typography variant="h4" gutterBottom>Mantenimiento</Typography>
      <Paper sx={{ p:2, mb:2 }}>
        <Typography variant="h6">Crear Orden</Typography>
        <Box sx={{ display: "flex", gap:1 }}>
          <TextField value={machineId} onChange={(e)=>setMachineId(e.target.value)} placeholder="MachineId" />
          <TextField value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Descripción" />
          <Button onClick={createOrder} variant="contained">Crear</Button>
        </Box>
      </Paper>

      <Paper sx={{ p:2 }}>
        <Typography variant="h6">Completar Orden</Typography>
        <Box sx={{ display: "flex", gap:1 }}>
          <TextField value={orderId} onChange={(e)=>setOrderId(e.target.value)} placeholder="OrderId" />
          <Button onClick={complete} variant="contained">Completar</Button>
        </Box>
      </Paper>
    </TemplateLayout>
  );
}
