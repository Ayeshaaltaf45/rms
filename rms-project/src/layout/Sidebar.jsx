import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
  Typography
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/admin" },
  { name: "Companies", path: "/admin/companies" },
  { name: "Demo Requests", path: "/admin/demo" },
  { name: "Users", path: "/admin/users" },
  { name: "Analytics", path: "/admin/analytics" },
  { name: "Settings", path: "/admin/settings" }
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          background: "rgba(12, 20, 42, 0.95)",
          color: "#fff",
          borderRight: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)"
        }
      }}
    >
      {/* HEADER */}
      <Box sx={{ p: 2.5, textAlign: "center" }}>
        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{
            background: "linear-gradient(90deg,#42a5f5,#1976d2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}
        >
           <b>ADMIN DASHBOARD</b>
        </Typography>
      </Box>

      {/* MENU */}
      <List sx={{ px: 1 }}>

        {menu.map((item) => {
          const active = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.name}
              onClick={() => navigate(item.path)}
              sx={{
                mb: 1,
                borderRadius: 2,
                position: "relative",
                transition: "0.3s",

                background: active
                  ? "rgba(66,165,245,0.15)"
                  : "transparent",

                "&:hover": {
                  background: "rgba(255,255,255,0.08)",
                  transform: "translateX(5px)"
                },

                "&::before": active
                  ? {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      top: "20%",
                      height: "60%",
                      width: "4px",
                      borderRadius: "10px",
                      background: "linear-gradient(180deg,#42a5f5,#1976d2)"
                    }
                  : {}
              }}
            >
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{
                  fontSize: "14px",
                  fontWeight: active ? "700" : "400",
                  color: active ? "#42a5f5" : "#ddd"
                }}
              />
            </ListItemButton>
          );
        })}

      </List>
    </Drawer>
  );
}