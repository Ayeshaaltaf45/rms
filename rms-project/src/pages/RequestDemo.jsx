import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  AppBar,        // ✅ ADD
  Toolbar,
  InputAdornment,
  Select,        // ✅ ADD
  MenuItem
} from "@mui/material";
import { useNavigate } from "react-router-dom"; // ✅ ADD
import { useState } from "react";
export default function RequestDemo() {
   const navigate = useNavigate(); // ✅ ADD
    // FORM STATE
  
  const [form, setForm] = useState({
    company: "",
    website: "",
    size: "",
    email: "",
    phone: "",
    countryCode: "+92"
  });
  const countryCodes = [
  { code: "+92", label: "Pakistan" },
  { code: "+91", label: "India" },
  { code: "+1", label: "USA" },
  { code: "+44", label: "UK" },
  { code: "+971", label: "UAE" }
];

  // ✅ SUGGESTIONS STATE
  const [suggestions, setSuggestions] = useState({});

  // ✅ LIVE CHECK FUNCTION
  const handleLiveCheck = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    let msg = "";

    if (name === "company") {
      if (value.length > 0 && value.length < 3)
        msg = "Company name too short";
    }

    if (name === "website") {
      if (value && !value.includes("."))
        msg = "Invalid website format (example.com)";
    }

    if (name === "email") {
      if (value && !/\S+@\S+\.\S+/.test(value))
        msg = "Invalid email format";
    }

    if (name === "phone") {
      if (value && !/^\d*$/.test(value))
        msg = "Only numbers allowed";
    }

    setSuggestions({ ...suggestions, [name]: msg });
  };

  return (
    <>
     

      {/* NAVBAR */}
     <AppBar position="sticky" color="inherit" elevation={1}>
       <Toolbar sx={{ justifyContent: "space-between" }}>
         <Typography variant="h6" fontWeight="bold">
           RecruitAI
         </Typography>
     
         <Box>
           <Button
             sx={{
               mx: 1,
               position: "relative",
               "&:hover": { color: "#1976d2" },
               "&::after": {
                 content: '""',
                 position: "absolute",
                 width: "0%",
                 height: "2px",
                 bottom: 0,
                 left: 0,
                 backgroundColor: "#1976d2",
                 transition: "0.3s"
               },
               "&:hover::after": { width: "100%" }
             }}
             onClick={() => navigate("/jobs")}
           >
             Jobs
           </Button>
     
           <Button
             sx={{
               mx: 1,
               position: "relative",
               "&:hover": { color: "#1976d2" },
               "&::after": {
                 content: '""',
                 position: "absolute",
                 width: "0%",
                 height: "2px",
                 bottom: 0,
                 left: 0,
                 backgroundColor: "#1976d2",
                 transition: "0.3s"
               },
               "&:hover::after": { width: "100%" }
             }}
             onClick={() => navigate("/dashboard")}
           >
             Dashboard
           </Button>
     
           <Button
             sx={{
               mx: 1,
               position: "relative",
               "&:hover": { color: "#1976d2" },
               "&::after": {
                 content: '""',
                 position: "absolute",
                 width: "0%",
                 height: "2px",
                 bottom: 0,
                 left: 0,
                 backgroundColor: "#1976d2",
                 transition: "0.3s"
               },
               "&:hover::after": { width: "100%" }
             }}
             onClick={() => navigate("/admin")}
           >
             Admin
           </Button>
         </Box>
     
         <Box>
           <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

  <Button
  sx={{
    px: 3,
    py: 1,
    borderRadius: "12px",
    fontWeight: "bold",
    color: "#1976d2",
    background: "rgba(25,118,210,0.08)",
    border: "1px solid rgba(25,118,210,0.3)",
    backdropFilter: "blur(6px)",
    transition: "all 0.3s ease",
    position: "relative",
    overflow: "hidden",

    "&:hover": {
      color: "#fff",
      background: "#1976d2",
      transform: "translateY(-3px)",
      boxShadow: "0 10px 25px rgba(25,118,210,0.35)"
    },

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-100%",
      width: "100%",
      height: "100%",
      background:
        "linear-gradient(120deg, transparent, rgba(255,255,255,0.3), transparent)",
      transition: "0.5s"
    },

    "&:hover::before": {
      left: "100%"
    }
  }}
  onClick={() => navigate("/auth")}
>
  Login
</Button>

  {/* REQUEST DEMO BUTTON */}
  <Button
    variant="contained"
    sx={{
      px: 3,
      borderRadius: "10px",
      background: "linear-gradient(135deg, #1976d2, #42a5f5)",
      color: "#fff",
      fontWeight: "bold",
      transition: "all 0.3s ease",
      position: "relative",
      overflow: "hidden",

      "&:hover": {
        transform: "translateY(-3px) scale(1.05)",
        boxShadow: "0 10px 25px rgba(25,118,210,0.4)",
        background: "linear-gradient(135deg, #1565c0, #1e88e5)"
      },

      "&::after": {
        content: '""',
        position: "absolute",
        width: "100%",
        height: "100%",
        top: 0,
        left: 0,
        background:
          "radial-gradient(circle, rgba(255,255,255,0.3) 10%, transparent 10.01%)",
        backgroundSize: "10px 10px",
        opacity: 0,
        transition: "0.3s"
      },

      "&:hover::after": {
        opacity: 1
      }
    }}
    onClick={() => navigate("/request-demo")}
  >
    Request a Demo
  </Button>
</Box>

         </Box>
       </Toolbar>
     </AppBar>

      {/* 🔵 HERO */}
      <Box
        sx={{
          py: 14,
          textAlign: "center",
          color: "white",
          position: "relative",
          overflow: "hidden",
          backgroundImage:
            "url(https://images.unsplash.com/photo-1504384308090-c894fdcc538d)",
          backgroundSize: "cover",
          backgroundPosition: "center",

          "@keyframes fadeUp": {
            from: { opacity: 0, transform: "translateY(40px)" },
            to: { opacity: 1, transform: "translateY(0)" }
          }
        }}
      >
        {/* OVERLAY */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(120deg, rgba(21,101,192,0.95), rgba(66,165,245,0.85))"
          }}
        />

        {/* BLOBS */}
        <Box
          sx={{
            position: "absolute",
            width: 250,
            height: 250,
            background: "#90caf9",
            borderRadius: "50%",
            filter: "blur(100px)",
            top: 50,
            left: -80
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 250,
            height: 250,
            background: "#42a5f5",
            borderRadius: "50%",
            filter: "blur(100px)",
            bottom: 50,
            right: -80
          }}
        />

        {/* CONTENT */}
        <Box
          sx={{
            position: "relative",
            maxWidth: 700,
            mx: "auto",
            animation: "fadeUp 1s ease"
          }}
        >
          <Typography
            sx={{
              background: "rgba(255,255,255,0.2)",
              px: 3,
              py: 1,
              borderRadius: "20px",
              display: "inline-block",
              mb: 3
            }}
          >
            AI-Powered Platform
          </Typography>

          <Typography variant="h3" fontWeight="bold">
            Request a Demo
          </Typography>

          <Typography mt={2} fontSize="18px" opacity={0.9}>
            See how RecruitAI can transform your hiring process.
          </Typography>

  {/* BUTTONS */}
<Box
  mt={4}
  sx={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px"   // 🔥 force spacing
  }}
>

  {/* 🔵 GET DEMO */}
  <Button
    variant="contained"
    size="large"
    sx={{
      minWidth: "180px",   // ✅ IMPORTANT (spacing fix)
      px: 4,
      py: 1.2,
      borderRadius: "12px",
      background: "#fff",
      color: "#1976d2",
      fontWeight: "bold",
      border: "2px solid #fff",
      transition: "all 0.3s ease",

      "&:hover": {
        background: "transparent",
        color: "#000",
        border: "2px solid #fff",
        transform: "translateY(-3px) scale(1.05)",
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
      },

      "&:active": {
        color: "#ff9800"
      }
    }}
  >
    Get Demo
  </Button>

  {/* 🔵 LEARN MORE */}
  <Button
    variant="outlined"
    size="large"
    sx={{
      minWidth: "180px",   // ✅ IMPORTANT
      px: 4,
      py: 1.2,
      borderRadius: "12px",
      borderColor: "#fff",
      color: "#fff",
      fontWeight: "bold",
      transition: "all 0.3s ease",

      "&:hover": {
        background: "#1976d2",
        borderColor: "#1976d2",
        color: "#fff",
        transform: "translateY(-3px) scale(1.05)",
        boxShadow: "0 8px 20px rgba(25,118,210,0.5)"
      }
    }}
  >
    Learn More
  </Button>

</Box>
        </Box>
      </Box>

      {/* ✨ WHAT YOU GET (FIXED DESIGN) */}
      <Box
        sx={{
          textAlign: "center",
          mt: 8,
          mb: 2,
          animation: "fadeUp 1s ease"
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          What you'll get in the demo
        </Typography>

        <Typography color="text.secondary" mt={1}>
          Our product specialists will walk you through a live demo tailored to your company.
        </Typography>
      </Box>

      {/* 🟢 GREEN CARD */}
      <Container sx={{ mt: 4, mb: 6 }}>
        <Box
          sx={{
            p: 4,
            borderRadius: "25px",
            background: "linear-gradient(135deg, #2e7d32, #43a047)",
            color: "white",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            textAlign: "center",
            transition: "0.3s",
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
            }
          }}
        >
          <Typography fontWeight="bold" fontSize="18px">
            Trusted by 500+ companies
          </Typography>

          <Typography variant="body2" mt={1} opacity={0.9}>
            From startups to Fortune 500 enterprises, RecruitAI helps teams hire 3x faster.
          </Typography>
        </Box>
      </Container>

      {/* 🔥 MAIN SECTION */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          py: 10,
          background: "#f5f7fb"
        }}
      >
        {/* BLOBS */}
        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            background: "#90caf9",
            borderRadius: "50%",
            filter: "blur(120px)",
            top: 100,
            left: -100
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            background: "#64b5f6",
            borderRadius: "50%",
            filter: "blur(120px)",
            bottom: 50,
            right: -100
          }}
        />

        {/* FORM */}
      <Container maxWidth="md">
        <Paper sx={{ p: 5, borderRadius: "25px" }}>

         <Typography
  variant="h5"
  fontWeight="bold"
  textAlign="center"
  sx={{ mb: 5 }}   // ✅ yahan gap increase
>
  <b>Company Details</b>
</Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

            {/* COMPANY */}
            <TextField
              label="Company Name"
              name="company"
              value={form.company}
              onChange={handleLiveCheck}
              error={!!suggestions.company}
              helperText={suggestions.company}
              fullWidth
            />

            {/* WEBSITE */}
            <TextField
              label="Website"
              name="website"
              value={form.website}
              onChange={handleLiveCheck}
              error={!!suggestions.website}
              helperText={suggestions.website}
              fullWidth
            />

            {/* SIZE */}
            <TextField
              label="Company Size"
              name="size"
              value={form.size}
              onChange={handleLiveCheck}
              error={!!suggestions.size}
              helperText={suggestions.size}
              fullWidth
            />

            {/* EMAIL */}
            <TextField
              label="Work Email"
              name="email"
              value={form.email}
              onChange={handleLiveCheck}
              error={!!suggestions.email}
              helperText={suggestions.email}
              fullWidth
            />

            

 <Box
  sx={{
    display: "flex",
    alignItems: "center",
    border: "1px solid #c4c4c4",
    borderRadius: "4px",
    px: 1.5,
    py: 1.2,
    transition: "0.3s",
    // backgroundColor: "#fff",
    "&:focus-within": {
      borderColor: "#1976d2",
      boxShadow: "0 0 0 2px rgba(25,118,210,0.15)"
    }
  }}
>
  {/* COUNTRY CODE */}
  <select
    value={form.countryCode}
    onChange={(e) =>
      setForm({ ...form, countryCode: e.target.value })
    }
    style={{
      border: "none",
      outline: "none",
      background: "transparent",
      fontSize: "14px",
      cursor: "pointer",
      paddingRight: "8px",
      color: "#333",
      minWidth: "75px"
    }}
  >
    {countryCodes.map((item, i) => (
      <option key={i} value={item.code}>
        {item.code}
      </option>
    ))}
  </select>

  {/* DIVIDER */}
  <span
    style={{
      color: "#ccc",
      marginRight: "10px",
      marginLeft: "5px",
      fontSize: "18px"
    }}
  >
    |
  </span>

  {/* PHONE INPUT */}
  <input
    name="phone"
    value={form.phone}
    onChange={handleLiveCheck}
    placeholder="Phone number"
    style={{
      border: "none",
      outline: "none",
      flex: 1,
      fontSize: "15px",
      color: "#333"
    }}
  />
</Box>

{/* ERROR MESSAGE */}
{suggestions.phone && (
  <Typography
    sx={{
      color: "#d32f2f",
      fontSize: "12px",
      mt: 0.5,
      ml: 1
    }}
  >
    {suggestions.phone}
  </Typography>
)}
 </Box>

          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 4,
              py: 1.5,
              borderRadius: "10px"
            }}
          >
            Submit Request
          </Button>
          </Paper>
        </Container>
      </Box>
    
    </>
  );
}