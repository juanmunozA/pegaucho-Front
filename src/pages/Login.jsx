import React, { useState } from "react";
import { Box, Paper, TextField, Button, Typography, IconButton } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useNavigate } from "react-router-dom";
import useAuth from "../auth/useAuth";
import loginBg from "../assets/PEGAUCHO.jpg";


export default function Login() {
  const theme = useTheme();
  const [mode, setMode] = React.useState(theme.palette.mode);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === "dark" ? "light" : "dark"));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(username, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Error en login");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.palette.background.default,
        transition: "background 0.5s ease",
      }}
    >
      {/* Contenedor centrado del login */}
      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* Card principal */}
        <Box
          sx={{
            display: "flex",
            width: { xs: "100%", sm: "90%", md: "960px" },
            height: { xs: "auto", md: "600px" },
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            backgroundColor: theme.palette.background.paper,
            position: "relative",
          }}
        >
          {/* Botón modo claro/oscuro */}
          <IconButton
            onClick={toggleColorMode}
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              color: "#fff",
              "&:hover": {
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(0,0,0,0.05)",
              },
              zIndex: 2,
            }}
          >
            {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>

          {/* Columna izquierda */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              p: { xs: 4, sm: 6 },
              backgroundColor: theme.palette.background.paper,
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, mb: 1, color: theme.palette.text.primary }}
            >
              Bienvenido de nuevo
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mb: 3,
                color: theme.palette.text.secondary,
                textAlign: "center",
              }}
            >
              Inicia sesión para acceder a tu panel de control
            </Typography>

            {/* Formulario */}
            <Box
              component="form"
              onSubmit={submit}
              sx={{
                display: "grid",
                gap: 2,
                width: "100%",
                maxWidth: 320,
              }}
            >
              <TextField
                label="Correo Electrónico"
                variant="outlined"
                fullWidth
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <TextField
                label="Contraseña"
                type="password"
                variant="outlined"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {error && (
                <Typography color="error" variant="body2">
                  {error}
                </Typography>
              )}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ mt: 1 }}
              >
                Iniciar Sesión
              </Button>
             
            </Box>
          </Box>

          {/* Columna derecha */}
          <Box
            sx={{
              flex: 1.5,
              display: { xs: "none", md: "block" },
              position: "relative",
              backgroundImage: `url(${loginBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              p: { xs: 4, sm: 6 },
              color: "#fff",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                bottom: 40,
                left: 40,
              }}
            >
              
            </Box>
          </Box>
        </Box>
      </Box>

      
    </Box>
  );
}
