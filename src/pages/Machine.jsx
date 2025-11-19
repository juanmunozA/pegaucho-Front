import React, { useState, useEffect } from "react";
import { Typography, TextField, Button, Paper, Box, List, ListItem, ListItemText } from "@mui/material";
import Sidebar from "../components/Sidebar";
import api from "../api";

export default function Machine() {
  const [machineName, setMachineName] = useState(""); // Nombre de la máquina
  const [machineLocation, setMachineLocation] = useState(""); // Ubicación de la máquina
  const [machineStatus, setMachineStatus] = useState(""); // Estado de la máquina
  const [machines, setMachines] = useState([]); // Lista de máquinas existentes
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Estado del Sidebar

  // Alternar el estado del Sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Obtener la lista de máquinas al cargar la página
  useEffect(() => {
    const fetchMachines = async () => {
      try {
        const res = await api.get("/api/machines"); // Cambia la ruta para incluir el prefijo /api
        setMachines(res.data);
      } catch (error) {
        console.error("Error al obtener las máquinas:", error.response?.data || error.message);
      }
    };
    fetchMachines();
  }, []);

  // Crear una nueva máquina
  const createMachine = async () => {
    try {
      const res = await api.post("/machines", {
        name: machineName,
        location: machineLocation,
        status: machineStatus,
      });
      setMachines((prev) => [...prev, res.data]); // Agregar la nueva máquina a la lista
      setMachineName("");
      setMachineLocation("");
      setMachineStatus("");
    } catch (error) {
      console.error("Error al crear la máquina:", error.response?.data || error.message);
    }
  };

  return (
    <>
      {/* Sidebar controlado por el estado local */}
      <Sidebar isOpen={isSidebarOpen} onToggleSidebar={toggleSidebar} />

      {/* Contenido principal */}
      <Box
        sx={{
          minHeight: "100vh",
          mt: "64px",
          ml: isSidebarOpen ? "250px" : "0", // Ajusta el margen según el estado del Sidebar
          transition: "margin 0.3s ease-in-out",
          p: 5,
        }}
      >
        <Typography variant="h4" gutterBottom>Gestión de Máquinas</Typography>

        {/* Formulario para crear una nueva máquina */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6">Crear Máquina</Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <TextField
              label="Nombre de la Máquina"
              value={machineName}
              onChange={(e) => setMachineName(e.target.value)}
              fullWidth
            />
            <TextField
              label="Ubicación de la Máquina"
              value={machineLocation}
              onChange={(e) => setMachineLocation(e.target.value)}
              fullWidth
            />
            <TextField
              label="Estado de la Máquina"
              value={machineStatus}
              onChange={(e) => setMachineStatus(e.target.value)}
              fullWidth
            />
            <Button variant="contained" onClick={createMachine}>Crear Máquina</Button>
          </Box>
        </Paper>

        {/* Lista de máquinas existentes */}
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Máquinas Existentes</Typography>
          <List>
            {machines.map((machine) => (
              <ListItem key={machine.id}>
                <ListItemText
                  primary={machine.name}
                  secondary={`Ubicación: ${machine.location}, Estado: ${machine.status}`}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Box>
    </>
  );
}