import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  TextField,
  MenuItem,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const bgImages = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  "https://images.unsplash.com/photo-1551434678-e076c223a692"
];

const jobsData = [
  { initials:"TN", title:"Senior Frontend Engineer", company:"TechNova Inc.", location:"San Francisco", experience:"5+ years", level:"Senior", applicants:47, salary:"$130k - $160k", posted:"2 days ago" },
  { initials:"DM", title:"AI/ML Engineer", company:"DeepMind Solutions", location:"New York", experience:"3+ years", level:"Mid", applicants:89, salary:"$140k - $180k", posted:"1 day ago" },
  { initials:"WP", title:"Product Manager", company:"WorkForce Pro", location:"Austin", experience:"1+ years", level:"Entry", applicants:34, salary:"$110k - $140k", posted:"3 days ago" },
  { initials:"GS", title:"Backend Developer", company:"GlobalSoft", location:"Chicago", experience:"4+ years", level:"Mid", applicants:52, salary:"$100k - $130k", posted:"2 days ago" },
  { initials:"NX", title:"UI/UX Designer", company:"NextGen Studio", location:"Los Angeles", experience:"2+ years", level:"Entry", applicants:28, salary:"$80k - $100k", posted:"4 days ago" },
  { initials:"AL", title:"DevOps Engineer", company:"Alpha Labs", location:"Seattle", experience:"5+ years", level:"Senior", applicants:61, salary:"$140k - $170k", posted:"1 day ago" }
];

export default function JobsPage() {
  const navigate = useNavigate();
  const [bgIndex, setBgIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Any");
  const [experience, setExperience] = useState("Any");

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const filteredJobs = jobsData.filter((job) => {
    return (
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (location === "Any" || job.location === location) &&
      (experience === "Any" || job.level === experience)
    );
  });

  return (
    <Box sx={{ background: "#f4f7ff", minHeight: "100vh" }}>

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
     

      {/* HERO */}
      <Box
        sx={{
          backgroundImage: `url(${bgImages[bgIndex]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          py: 12,
          position: "relative"
        }}
      >
        <Box sx={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} />

        <Container sx={{ position: "relative", textAlign: "center" }}>

          <Typography variant="h3" sx={{ color: "#fff", fontWeight: 800 }}>
            Find Your Dream Job
          </Typography>

          <Typography sx={{ color: "#fff", mt: 2 }}>
            Discover AI matched opportunities
          </Typography>

          {/* SEARCH */}
          <Box
            sx={{
              mt: 6,
              display: "flex",
              background: "rgba(255,255,255,0.95)",
              borderRadius: 4,
              p: 2,
              gap: 2,
              maxWidth: 900,
              mx: "auto"
            }}
          >
            <TextField
              fullWidth
              variant="standard"
              placeholder="Search jobs..."
              onChange={(e) => setSearch(e.target.value)}
            />

            <TextField select variant="standard" value={location} onChange={(e) => setLocation(e.target.value)}>
              <MenuItem value="Any">All Location</MenuItem>
              <MenuItem value="San Francisco">San Francisco</MenuItem>
              <MenuItem value="New York">New York</MenuItem>
              <MenuItem value="Austin">Austin</MenuItem>
            </TextField>

            <TextField select variant="standard" value={experience} onChange={(e) => setExperience(e.target.value)}>
              <MenuItem value="Any">Any Level</MenuItem>
              <MenuItem value="Entry">Entry</MenuItem>
              <MenuItem value="Mid">Mid</MenuItem>
              <MenuItem value="Senior">Senior</MenuItem>
            </TextField>

            <Button variant="contained">Search</Button>
          </Box>

        </Container>
      </Box>

     {/* JOB LIST */}
<Container sx={{ py: 8 }}>

  <Typography
    variant="h5"
    textAlign="center"
    fontWeight="700"
    mb={6}
    sx={{
      letterSpacing: "0.5px",
      color: "#1a1a1a"
    }}
  >
    {search
      ? `${search.charAt(0).toUpperCase() + search.slice(1)} Jobs Found`
      : `${filteredJobs.length} Jobs Found`}
  </Typography>

  <Box sx={{ display: "flex", justifyContent: "center" }}>

    <Grid
      container
      spacing={3}
      sx={{ maxWidth: "1100px", justifyContent: "center" }}
    >

      {filteredJobs.slice(0, 6).map((job, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>

          <Card
            sx={{
              height: 330,
              borderRadius: 4,
              p: 2.5,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              textAlign: "center",

              // ✨ GLASS EFFECT
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(25,118,210,0.08)",

              boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
              transition: "all 0.35s ease",

              position: "relative",
              overflow: "hidden",

              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "3px",
                background: "linear-gradient(90deg,#1976d2,#42a5f5)",
                opacity: 0,
                transition: "0.3s"
              },

              "&:hover": {
                transform: "translateY(-10px) scale(1.02)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.12)"
              },

              "&:hover::before": {
                opacity: 1
              }
            }}
          >

            {/* TOP SECTION */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.9,
                width: "100%"
              }}
            >

              {/* AVATAR */}
              <Avatar
                sx={{
                  bgcolor: "primary.main",
                  width: 56,
                  height: 56,
                  fontWeight: "bold",
                  boxShadow: "0 6px 15px rgba(25,118,210,0.3)"
                }}
              >
                {job.initials}
              </Avatar>

              {/* TITLE */}
              <Typography
                fontWeight="700"
                sx={{
                  fontSize: "15px",
                  lineHeight: 1.2,
                  maxWidth: "90%"
                }}
              >
                {job.title}
              </Typography>

              {/* COMPANY */}
              <Typography
                color="text.secondary"
                sx={{ fontSize: "13px", fontWeight: 500 }}
              >
                {job.company}
              </Typography>

              {/* LOCATION CHIP */}
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                  justifyContent: "center"
                }}
              >
                <Chip
                  label={job.location}
                  size="small"
                  sx={{ fontSize: "10px" }}
                />
                <Chip
                  label={job.experience}
                  size="small"
                  sx={{ fontSize: "10px" }}
                />
              </Box>

              {/* APPLICANTS */}
              <Typography sx={{ fontSize: "12px", opacity: 0.7 }}>
                {job.applicants} applicants
              </Typography>

              {/* SALARY */}
              <Typography
                fontWeight="700"
                sx={{
                  fontSize: "14px",
                  color: "#1976d2"
                }}
              >
                {job.salary}
              </Typography>

              {/* LEVEL BADGE */}
              <Chip
                label={job.level}
                size="small"
                sx={{
                  mt: 0.5,
                  fontSize: "11px",
                  background: "rgba(25,118,210,0.1)",
                  color: "#1976d2",
                  fontWeight: "600"
                }}
              />
            </Box>

            {/* BUTTON SECTION */}
            <Box sx={{ width: "100%", mt: 1 }}>

              <Button
                fullWidth
                variant="contained"
                sx={{
                  borderRadius: 3,
                  py: 1,
                  fontWeight: "600",
                  background: "linear-gradient(135deg,#1976d2,#42a5f5)",
                  transition: "0.3s",

                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 12px 25px rgba(25,118,210,0.35)"
                  }
                }}
              >
                Apply Now
              </Button>

              <Typography
                variant="caption"
                display="block"
                textAlign="center"
                sx={{ mt: 0.6, opacity: 0.6 }}
              >
                Posted {job.posted}
              </Typography>

            </Box>

          </Card>

        </Grid>
      ))}

    </Grid>

  </Box>
</Container>
    </Box>
  );
}