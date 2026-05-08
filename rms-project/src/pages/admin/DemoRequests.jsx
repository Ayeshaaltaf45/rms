import {
  Box,
  Typography,
  Paper,
  Chip
} from "@mui/material";
import DataTable from "../../components/DataTable";

const drawerWidth = 240;

export default function DemoRequests() {
  const columns = ["company", "email", "status"];

  const rows = [
    { company: "ABC Ltd", email: "abc@mail.com", status: "Pending" },
    { company: "Tech Corp", email: "tech@mail.com", status: "Approved" },
    { company: "Biz Group", email: "biz@mail.com", status: "Rejected" }
  ];

  // 🔥 Better UI formatting
  const formattedRows = rows.map((row) => ({
    ...row,
    status: (
      <Chip
        label={row.status}
        size="small"
        sx={{
          fontWeight: "bold",
          background:
            row.status === "Pending"
              ? "#ff9800"
              : row.status === "Approved"
              ? "#2e7d32"
              : "#d32f2f",
          color: "white"
        }}
      />
    )
  }));

  return (
  //   <Box
  //     sx={{
  //       p: 3,
  //       ml: `${drawerWidth}px`, // ✅ sidebar fix
  //       mt: "64px", // ✅ navbar fix
  //       minHeight: "100vh",

  //       // 🔥 Background Image
  //  backgroundImage:
  // 'url("https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80")',
  //       backgroundSize: "cover",
  //       backgroundPosition: "center",

  //       // 🔥 Light overlay
  //       position: "relative",
  //       zIndex: 1,
  //       "&::before": {
  //         content: '""',
  //         position: "absolute",
  //         inset: 0,
  //         background: "rgba(255,255,255,0.25)",
  //         zIndex: -1
  //       }
  //     }}
  //   >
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
    rgba(228, 233, 238, 0.92),
    rgba(25, 118, 210, 0.75),
    rgba(3, 169, 244, 0.55)
  ),
  url("https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80")
`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

        overflowY: "auto"
      }}
    >
      {/* HEADER */}
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Demo Requests
      </Typography>

      {/* TABLE CARD */}
      <Paper
        elevation={4}
        sx={{
          p: 3,
          borderRadius: "16px",
          backdropFilter: "blur(6px)",
          background: "rgba(255,255,255,0.85)"
        }}
      >
        <Typography variant="h6" mb={2} fontWeight="bold">
          Requests List
        </Typography>

        {/* TABLE */}
        <DataTable columns={columns} rows={formattedRows} />
      </Paper>
    </Box>
  );
}