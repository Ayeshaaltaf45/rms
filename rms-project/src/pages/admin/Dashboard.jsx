import { Box, Grid, Typography, Paper } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import RequestPageIcon from "@mui/icons-material/RequestPage";
import GroupIcon from "@mui/icons-material/Group";

const drawerWidth = 240; // 👈 sidebar width (IMPORTANT)

const stats = [
  {
    title: "Total Companies",
    value: "120",
    icon: <BusinessIcon />,
    color: "#1976d2"
  },
  {
    title: "Active Companies",
    value: "95",
    icon: <PeopleIcon />,
    color: "#2e7d32"
  },
  {
    title: "Demo Requests",
    value: "30",
    icon: <RequestPageIcon />,
    color: "#ed6c02"
  },
  {
    title: "Total Users",
    value: "450",
    icon: <GroupIcon />,
    color: "#9c27b0"
  }
];

export default function Dashboard() {
  return (
    // <Box
    //   sx={{
    //     p: 3,
    //     ml: `${drawerWidth}px`, // 👈 THIS FIXES OVERLAP
    //     mt: "64px", // 👈 navbar height
    //     minHeight: "100vh",

    //     // 🔥 BACKGROUND IMAGE
    //     backgroundImage:
    //       'url("https://images.unsplash.com/photo-1460925895917-afdab827c52f")',
    //     backgroundSize: "cover",
    //     backgroundPosition: "center",
    //     backgroundRepeat: "no-repeat",

    //   position: "relative",
    //     zIndex: 1,

    //     "&::before": {
    //     content: '""',
    //     position: "absolute",
    //     inset: 0, // 👈 shortcut for top, left, right, bottom
    //     background: "rgba(255, 255, 255, 0.95)", // 👈 LIGHT overlay
    //     zIndex: -1
    //     }
    //   }}
    // >
    <Box
      sx={{
        position: "fixed",
        top: "64px",
        left: `${drawerWidth}px`,
        right: 0,
        bottom: 0,

        p: 3,

        backgroundImage: `
          linear-gradient(
            135deg,
            rgba(13, 27, 42, 0.92),
            rgba(25, 118, 210, 0.75),
            rgba(3, 169, 244, 0.55)
          ),
          'url("https://images.unsplash.com/photo-1460925895917-afdab827c52f")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

        overflowY: "auto"
      }}
    >

      {/* HEADER */}
      <Typography variant="h4" fontWeight="bold" mb={4}>
        Admin Dashboard
      </Typography>

      {/* STATS GRID */}
      <Grid container spacing={4}>
        {stats.map((item, i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "white",
                transition: "0.3s",
                cursor: "pointer",

                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.15)"
                }
              }}
            >
              {/* LEFT TEXT */}
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  {item.title}
                </Typography>

                <Typography variant="h5" fontWeight="bold">
                  {item.value}
                </Typography>
              </Box>

              {/* ICON */}
              <Box
                sx={{
                  width: 50,
                  height: 50,
                  borderRadius: "12px",
                  background: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "24px"
                }}
              >
                {item.icon}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* EXTRA SECTION */}
      <Box
        sx={{
          mt: 5,
          p: 3,
          borderRadius: 3,
          background: "linear-gradient(135deg, #1976d2, #42a5f5)",
          color: "white"
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Welcome back, Admin 
        </Typography>

        <Typography variant="body2" mt={1}>
          Here is your system overview. Monitor companies, users, and demo requests in real time.
        </Typography>
      </Box>

    </Box>
  );
}