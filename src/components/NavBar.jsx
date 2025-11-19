import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import logo from "../assets/PEGAUCHO.jpg"; // Asegúrate de que la ruta sea correcta
import Sidebar from "./Sidebar";
import useAuth from "../auth/useAuth";

export default function NavBar() {
  const { logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prevState) => !prevState); // Cambia el estado del sidebar
  };

  return (
    <>
      {/* Navbar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          
          
          <Typography 
            variant="h6" 
            sx={{ 
              flexGrow: 1, 
              ml:2, 
            }}
          >
            Pegaucho
          </Typography>
          
          {/* Imagen al lado derecho */}
          <Box
            component="img"
            src={logo}
            alt="Pegaucho Logo"
            sx={{
              height: 64, // Ajusta el tamaño de la imagen
              
              mr: 70, 
            }}
            
          />

          <Button color="inherit" onClick={logout}>
            Salir
          </Button>
          
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />
      
    </>
  );
}
