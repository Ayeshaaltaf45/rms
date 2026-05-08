import {
  Box,
  Grid,
  TextField,
  Button,
  Typography,
  ToggleButton,
  ToggleButtonGroup
} from "@mui/material";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const images = [
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  "https://images.unsplash.com/photo-1552664730-d307ca884978"
];

export default function AuthPage() {
  const [imageIndex, setImageIndex] = useState(0);
  const [tab, setTab] = useState("signup");
  const [role, setRole] = useState("HR");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    localStorage.setItem(`user-${role}`, JSON.stringify(form));
    alert(`${role} Account Created`);
    setTab("login");
  };

  const handleLogin = () => {
    const data = JSON.parse(localStorage.getItem(`user-${role}`));

    if (data && data.email === form.email && data.password === form.password) {
      alert(`${role} Login Successful`);
      navigate("/dashboard");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
  <Box
    sx={{
      height: "100vh",
      width: "100vw",
      display: "flex",
      overflow: "hidden"
    }}
  >

    {/* LEFT IMAGE 50% */}
    <Box
      sx={{
        width: "50%",
        height: "100vh",
        position: "relative",
        backgroundImage: `url(${images[imageIndex]})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.75), rgba(0,150,255,0.6))"
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          color: "white",
          textAlign: "center"
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Hire smarter with
        </Typography>
        <Typography variant="h2" fontWeight="bold" color="#00e5ff">
          AI Intelligence
        </Typography>
      </Box>
    </Box>

    {/* RIGHT FORM 50% */}
    <Box
      sx={{
        width: "50%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f7fb"
      }}
    >
      <Box
        component={motion.div}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        sx={{
          width: "80%",
          maxWidth: "420px",
          background: "white",
          p: 4,
          borderRadius: 3,
          boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
        }}
      >

        {/* TOGGLE */}
        <ToggleButtonGroup
          value={tab}
          exclusive
          onChange={(e, val) => val && setTab(val)}
          fullWidth
          sx={{ mb: 3 }}
        >
          <ToggleButton value="login">Sign In</ToggleButton>
          <ToggleButton value="signup">Create</ToggleButton>
        </ToggleButtonGroup>

        <Typography variant="h5" fontWeight="bold" mb={2}>
          {tab === "signup" ? "Create Account" : "Welcome Back"}
        </Typography>

        {/* ROLES */}
        <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
          {["Admin", "HR", "Candidate"].map((r) => (
            <Button
              key={r}
              variant={role === r ? "contained" : "outlined"}
              onClick={() => setRole(r)}
              sx={{ flex: 1 }}
            >
              {r}
            </Button>
          ))}
        </Box>

        {/* FORM */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {tab === "signup" && (
            <TextField label="Full Name" name="name" onChange={handleChange} />
          )}

          <TextField label="Email" name="email" onChange={handleChange} />
          <TextField label="Password" type="password" name="password" onChange={handleChange} />

          {tab === "signup" && (
            <TextField label="Confirm Password" type="password" name="confirm" onChange={handleChange} />
          )}

          <Button
            variant="contained"
            size="large"
            sx={{ mt: 2 }}
            onClick={tab === "signup" ? handleSignup : handleLogin}
          >
            {tab === "signup" ? "Create Account" : "Sign In"}
          </Button>
        </Box>

      </Box>
    </Box>

  </Box>
);
}