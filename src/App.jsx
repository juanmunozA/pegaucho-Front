import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

import NavBar from "./components/NavBar"; // Importa el NavBar
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Production from "./pages/Production";
import Quality from "./pages/Quality";
import Maintenance from "./pages/Maintenance";
import ProtectedRoute from "./components/ProtectedRoute";
import useAuth from "./auth/useAuth";
import Machine from "./pages/Machine";      

export default function App() {
  const { notifications, setNotifications } = useAuth();
  const [open, setOpen] = React.useState(false);
  const [current, setCurrent] = React.useState(null);
  const location = useLocation(); // Obtén la ruta actual

  React.useEffect(() => {
    if (notifications.length > 0) {
      setCurrent(notifications[0]);
      setOpen(true);
      // remove shown notification
      setNotifications((prev) => prev.slice(1));
    }
  }, [notifications]);

  const handleClose = () => setOpen(false);

  return (
    <>
      <CssBaseline />

      {/* Renderiza el NavBar solo si no estás en la página de login */}
      {location.pathname !== "/login" && <NavBar />}

      <Container sx={{ mt: 3 }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
          <Route path="/machines" element={<Machine />} />
          <Route path="/production" element={<ProtectedRoute><Production /></ProtectedRoute>} />
          <Route path="/quality" element={<ProtectedRoute><Quality /></ProtectedRoute>} />
          <Route path="/maintenance" element={<ProtectedRoute><Maintenance /></ProtectedRoute>} />
        </Routes>
      </Container>

      <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert onClose={handleClose} severity="info" sx={{ width: "100%" }}>
          {current ? `${current.title} — ${JSON.stringify(current.payload)}` : ""}
        </Alert>
      </Snackbar>
    </>
  );
}
