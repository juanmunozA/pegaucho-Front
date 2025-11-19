import React, { useState, useEffect } from "react";
import { Box, List, ListItem, ListItemButton, ListItemText, Collapse, Typography, IconButton, useMediaQuery, useTheme, Tooltip } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";

import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ isOpen, onToggleSidebar }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  
  return (
    <>
      {/* Botón para abrir/cerrar el Sidebar */}
      <IconButton
        onClick={onToggleSidebar}
        sx={{
          position: "fixed",
          top: 20,
          left: 16,
          zIndex: 1300, 
          color: theme.palette.text.primary,
        }}
      >
        <MenuIcon />
      </IconButton>

      {/* Sidebar */}
      <Box
        sx={{
          position: "fixed",
          left: 0,
          top: "80px",
          width: 250,
          height: "calc(100vh - 80px)",
          backgroundColor: theme.palette.background.paper,
          boxShadow: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          p: 2,
          overflowY: "auto",
          transition: "transform 0.3s ease-in-out",
          transform: isOpen ? "translateX(0)" : "translateX(-250px)",
          zIndex: 1000,
        }}
      >
        {/* Botones de Navegación */}
        <List>
          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton onClick={() => navigate("/dashboard")} sx={listButtonStyle}>
              <DashboardIcon sx={{ mr: 1 }} />
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton onClick={() => navigate("/inventory")} sx={listButtonStyle}>
              <AssessmentIcon sx={{ mr: 1 }} />
              <ListItemText primary="Inventario" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton onClick={() => navigate("/machines")} sx={listButtonStyle}>
              <PeopleIcon sx={{ mr: 1 }} />
              <ListItemText primary="Máquinas" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton onClick={() => navigate("/production")} sx={listButtonStyle}>
              <AssessmentIcon sx={{ mr: 1 }} />
              <ListItemText primary="Producción" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton onClick={() => navigate("/quality")} sx={listButtonStyle}>
              <AssessmentIcon sx={{ mr: 1 }} />
              <ListItemText primary="Calidad" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton onClick={() => navigate("/maintenance")} sx={listButtonStyle}>
              <AssessmentIcon sx={{ mr: 1 }} />
              <ListItemText primary="Mantenimiento" />
            </ListItemButton>
          </ListItem>
        </List>

        

      </Box>
    </>
  );
};

Sidebar.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onToggleSidebar: PropTypes.func.isRequired,
};

const listButtonStyle = {
  boxShadow: 2,
  border: 1,
  borderRadius: 2,
  borderColor: "#00a5ff",
  mb: 2,
};

export default Sidebar;