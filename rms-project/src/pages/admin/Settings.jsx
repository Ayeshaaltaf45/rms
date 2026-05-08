import {
  Box,
  Typography,
  TextField,
  Button,
  Paper
} from "@mui/material";

const drawerWidth = 240;

export default function Settings() {
  return (
    <Box
      sx={{
        p: 3,
        ml: `${drawerWidth}px`, // ✅ sidebar fix
        mt: "64px", // ✅ navbar fix
        minHeight: "100vh",

        // 🔥 CLEAN BACKGROUND (less distracting)
       backgroundImage:
  'url("https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",

        // 🔥 LIGHT OVERLAY
        position: "relative",
        zIndex: 1,
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: "rgba(255,255,255,0.35)",
          zIndex: -1
        }
      }}
    >
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Settings
      </Typography>

      {/* GENERAL SETTINGS */}
      <Paper
        elevation={5}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: "16px",
          backdropFilter: "blur(6px)",
          background: "rgba(255,255,255,0.9)"
        }}
      >
        <Typography fontWeight="bold" mb={2}>
          General Settings
        </Typography>

        <TextField
          label="Platform Name"
          fullWidth
          sx={{ mb: 2 }}
        />

        <TextField
          label="Support Email"
          fullWidth
          sx={{ mb: 2 }}
        />

        <Button
          variant="contained"
          sx={{
            borderRadius: "10px",
            px: 4,
            textTransform: "none"
          }}
        >
          Save Changes
        </Button>
      </Paper>

      {/* ADMIN MANAGEMENT */}
      <Paper
        elevation={5}
        sx={{
          p: 3,
          borderRadius: "16px",
          backdropFilter: "blur(6px)",
          background: "rgba(255,255,255,0.9)"
        }}
      >
        <Typography fontWeight="bold" mb={2}>
          Admin Management
        </Typography>

        <TextField
          label="New Admin Email"
          fullWidth
          sx={{ mb: 2 }}
        />

        <Button
          variant="contained"
          color="secondary"
          sx={{
            borderRadius: "10px",
            px: 4,
            textTransform: "none"
          }}
        >
          Add Admin
        </Button>
      </Paper>
    </Box>
  );
}