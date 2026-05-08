import {
  Box,
  Typography,
  Paper,
  Chip
} from "@mui/material";
import DataTable from "../../components/DataTable";

const drawerWidth = 240;

export default function Companies() {
  const columns = ["name", "industry", "status"];

  const rows = [
    { name: "Tech Corp", industry: "IT", status: "Active" },
    { name: "Biz Group", industry: "Finance", status: "Inactive" },
    { name: "Soft Solutions", industry: "Software", status: "Active" }
  ];

  const formattedRows = rows.map((row) => ({
    ...row,
    status: (
      <Chip
        label={row.status}
        color={row.status === "Active" ? "success" : "default"}
        size="small"
        sx={{ fontWeight: "bold" }}
      />
    )
  }));

  return (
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
            rgba(225, 227, 229, 0.92),
            rgba(25, 118, 210, 0.75),
            rgba(3, 169, 244, 0.55)
          ),
          url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

        overflowY: "auto"
      }}
    >
      {/* HEADER */}
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
        color="white"
      >
        Companies Management
      </Typography>

      {/* TABLE CARD */}
      <Paper
        elevation={6}
        sx={{
          p: 3,
          borderRadius: "20px",
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.88)"
        }}
      >
        <Typography variant="h6" mb={2} fontWeight="bold">
          Company List
        </Typography>

        <DataTable columns={columns} rows={formattedRows} />
      </Paper>
    </Box>
  );
}