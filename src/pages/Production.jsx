import React, { useState } from "react";
import { Box, Typography, Button, TextField, useMediaQuery, useTheme } from "@mui/material";
import Sidebar from "../components/Sidebar";
import api from "../api";

export default function Production() {
  const [status, setStatus] = useState("Planned");
  const [createdById, setCreatedById] = useState("");
  const [orderId, setOrderId] = useState("");
  const [batchNumber, setBatchNumber] = useState("");
  const [quantity, setQuantity] = useState(0);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  // Crear una nueva orden de producción
  const createOrder = async () => {
    try {
      const res = await api.post("/production", {
        status,
        createdById: parseInt(createdById) || null,
      });
      setOrderId(res.data.id); // Guarda el ID de la orden creada
    } catch (error) {
      console.error("Error al crear la orden de producción:", error.response?.data || error.message);
    }
  };

  // Crear un nuevo batch asociado a la orden
  const createBatch = async () => {
    try {
      await api.post(`/production/${orderId}/batches`, { batchNumber, quantity });
      setBatchNumber("");
      setQuantity(0);
    } catch (error) {
      console.error("Error al crear el batch:", error.response?.data || error.message);
    }
  };

  return (
    <>
      <Sidebar isOpen={isSidebarOpen} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      <Box
        sx={{
          minHeight: "100vh",
          mt: "64px",
          ml: isSmallScreen ? 0 : isSidebarOpen ? "250px" : 0,
          transition: "margin 0.3s ease-in-out",
          p: 5,
          background: theme.palette.background.gradient,
        }}
      >
        <Typography variant="h4" sx={{ mb: 3 }}>
          Producción
        </Typography>

        {/* Crear Orden de Producción */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Crear Orden de Producción
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <TextField
              label="Estado"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              placeholder="Estado (Planned, In Progress, etc.)"
            />
            <TextField
              label="ID del Usuario Creador"
              value={createdById}
              onChange={(e) => setCreatedById(e.target.value)}
              placeholder="ID del usuario creador"
            />
            <Button variant="contained" onClick={createOrder}>
              Crear Orden
            </Button>
          </Box>
          {orderId && (
            <Typography sx={{ mt: 2 }}>Orden creada: {orderId}</Typography>
          )}
        </Box>

        {/* Crear Batch */}
        <Box>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Crear Batch (marcar como producido)
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <TextField
              label="ID de la Orden"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="ID de la Orden"
            />
            <TextField
              label="Número del Batch"
              value={batchNumber}
              onChange={(e) => setBatchNumber(e.target.value)}
              placeholder="Número del Batch"
            />
            <TextField
              label="Cantidad"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              placeholder="Cantidad"
            />
            <Button variant="contained" onClick={createBatch}>
              Crear Batch
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
}