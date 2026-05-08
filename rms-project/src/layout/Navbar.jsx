import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  InputBase,
  Avatar,
  Badge
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";

const drawerWidth = 240;

export default function Navbar() {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        background: "#ffffff",
        color: "#000",
        borderBottom: "1px solid #eee"
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

        {/* LEFT: TITLE */}
        <Typography variant="h6" fontWeight="bold">
          
        </Typography>

        {/* CENTER: SEARCH */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            background: "#f1f3f4",
            px: 2,
            py: 0.5,
            borderRadius: "10px",
            width: "40%"
          }}
        >
          <SearchIcon sx={{ color: "gray", mr: 1 }} />
          <InputBase placeholder="Search..." fullWidth />
        </Box>

        {/* RIGHT: ICONS */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          
          {/* Notification */}
          <IconButton>
            <Badge badgeContent={4} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Profile */}
          <Avatar sx={{ bgcolor: "#1976d2" }}>A</Avatar>
        </Box>

      </Toolbar>
    </AppBar>
  );
}