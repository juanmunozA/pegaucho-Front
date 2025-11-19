import React, { useState } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import Sidebar from "./Sidebar";

export default function TemplateLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Estado local para el Sidebar
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev); // Alterna el estado del Sidebar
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
          ml: isSmallScreen ? 0 : isSidebarOpen ? "250px" : 0, // Ajusta el margen según el estado del Sidebar
          transition: "margin 0.3s ease-in-out",
          p: 5,
          background: theme.palette.background.gradient,
        }}
      >
        {children}
      </Box>
    </>
  );
}
