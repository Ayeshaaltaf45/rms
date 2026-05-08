import {
  Box,
  Typography,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Chip,
  Paper,
  InputAdornment
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";

import { useState } from "react";
import { ConfirmModal } from "../../components/Modals";

const drawerWidth = 240;

const users = [
  {
    name: "Ali Khan",
    email: "ali@gmail.com",
    role: "System Admin",
    status: "Active",
    date: "2026-05-01"
  },
  {
    name: "Sara Ahmed",
    email: "sara@gmail.com",
    role: "Company Admin",
    status: "Disabled",
    date: "2026-04-20"
  }
];

export default function Users() {
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    // <Box
    //   sx={{
    //     p: 3,
    //     ml: `${drawerWidth}px`, // ✅ sidebar fix
    //     mt: "64px", // ✅ navbar fix
    //     minHeight: "100vh",

    //     // 🔥 UNIQUE BACKGROUND (users/admin feel)
    //     backgroundImage:
    //       'url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80")',
    //     backgroundSize: "cover",
    //     backgroundPosition: "center",

    //     // 🔥 LIGHT OVERLAY
    //     position: "relative",
    //     zIndex: 1,
    //     "&::before": {
    //       content: '""',
    //       position: "absolute",
    //       inset: 0,
    //       background: "rgba(255,255,255,0.25)",
    //       zIndex: -1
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
            rgba(225, 227, 229, 0.92),
            rgba(25, 118, 210, 0.75),
            rgba(3, 169, 244, 0.55)
          ),
          url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

        overflowY: "auto"
      }}
    > 
      {/* HEADER */}
      <Typography variant="h4" fontWeight="bold" mb={3}>
        System Users
      </Typography>

      {/* SEARCH */}
      <TextField
        placeholder="Search Users..."
        fullWidth
        sx={{
          mb: 3,
          background: "rgba(255,255,255,0.9)",
          borderRadius: "10px"
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          )
        }}
      />

      {/* TABLE CARD */}
      <Paper
        elevation={5}
        sx={{
          borderRadius: "16px",
          overflow: "hidden",
          backdropFilter: "blur(6px)",
          background: "rgba(255,255,255,0.9)"
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ background: "#f5f5f5" }}>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Role</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell><b>Created Date</b></TableCell>
              <TableCell><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((u, i) => (
              <TableRow
                key={i}
                hover
                sx={{
                  transition: "0.2s",
                  "&:hover": {
                    background: "rgba(25,118,210,0.05)"
                  }
                }}
              >
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.role}</TableCell>

                <TableCell>
                  <Chip
                    label={u.status}
                    size="small"
                    sx={{
                      fontWeight: "bold",
                      background:
                        u.status === "Active" ? "#2e7d32" : "#9e9e9e",
                      color: "white"
                    }}
                  />
                </TableCell>

                <TableCell>{u.date}</TableCell>

                <TableCell>
                  <IconButton color="primary">
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() => {
                      setSelectedUser(u);
                      setOpenDelete(true);
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* DELETE MODAL */}
      <ConfirmModal
        open={openDelete}
        title="Delete User"
        description={`Are you sure you want to delete ${selectedUser?.name}?`}
        onClose={() => setOpenDelete(false)}
        onConfirm={() => {
          console.log("Deleted:", selectedUser);
          setOpenDelete(false);
        }}
      />
    </Box>
  );
}