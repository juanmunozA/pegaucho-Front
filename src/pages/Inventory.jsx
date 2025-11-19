import React, { useEffect, useState } from "react";
import api from "../api";
import { Typography, Box, Button, TextField, Table, TableBody, TableCell, TableHead, TableRow, Paper } from "@mui/material";
import TemplateLayout from "../components/TemplateLayout";

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ sku: "", name: "", quantity: 0, minThreshold: 0, location: "", supplier: "" });
  const [delta, setDelta] = useState(0);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    const res = await api.get("/inventory");
    setItems(res.data);
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post("/inventory", form);
    setForm({ sku: "", name: "", quantity: 0, minThreshold: 0, location: "", supplier: "" });
    load();
  };

  const adjust = async (id) => {
    await api.post(`/inventory/${id}/adjust`, { delta, reason: "Ajuste desde frontend" });
    setDelta(0);
    load();
  };

  return (
    <TemplateLayout>
      <Typography variant="h4" gutterBottom>Inventario</Typography>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6">Crear Item</Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
          <TextField label="SKU" value={form.sku} onChange={(e)=>setForm({...form, sku: e.target.value})} />
          <TextField label="Nombre" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} />
          <TextField label="Cantidad" type="number" value={form.quantity} onChange={(e)=>setForm({...form, quantity: e.target.value})} />
          <TextField label="Min Threshold" type="number" value={form.minThreshold} onChange={(e)=>setForm({...form, minThreshold: e.target.value})} />
          <TextField label="Ubicación" value={form.location} onChange={(e)=>setForm({...form, location: e.target.value})} />
          <TextField label="Proveedor" value={form.supplier} onChange={(e)=>setForm({...form, supplier: e.target.value})} />
        </Box>
        <Button sx={{ mt: 1 }} variant="contained" onClick={create}>Crear</Button>
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">Items</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>SKU</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>Cantidad</TableCell>
              <TableCell>Min</TableCell>
              <TableCell>Ubicación</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map(it => (
              <TableRow key={it.id} hover>
                <TableCell>{it.sku}</TableCell>
                <TableCell>{it.name}</TableCell>
                <TableCell>{it.quantity}</TableCell>
                <TableCell>{it.minThreshold}</TableCell>
                <TableCell>{it.location}</TableCell>
                <TableCell>
                  <Button size="small" onClick={()=>setSelected(it)}>Ajustar</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {selected && (
          <Box sx={{ mt:2 }}>
            <Typography> Ajustar: {selected.name} (SKU: {selected.sku}) </Typography>
            <TextField type="number" value={delta} onChange={(e)=>setDelta(parseFloat(e.target.value))} />
            <Button sx={{ ml:1 }} variant="contained" onClick={()=>adjust(selected.id)}>Enviar ajuste</Button>
            <Button sx={{ ml:1 }} onClick={()=>setSelected(null)}>Cancelar</Button>
          </Box>
        )}
      </Paper>
    </TemplateLayout>
  );
}
