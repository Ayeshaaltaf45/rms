import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Grid,
  Card,
  CardContent
} from "@mui/material";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";



export default function Home() {
  const navigate = useNavigate();

  //  Background Images
  const images = [
    "https://images.unsplash.com/photo-1497366216548-37526070297c",
    "https://images.unsplash.com/photo-1556761175-b413da4baf72",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
  ];

  const [index, setIndex] = useState(0);
  

const testimonials = [
  {
    text: "RecruitAI reduced our time-to-hire by 60%.",
    name: "Sarah Mitchell",
    role: "Head of Talent, Stripe",
    color: "#1976d2",
    initials: "SM"
  },
  {
    text: "Hiring process became 3x faster and smoother.",
    name: "James Chen",
    role: "VP People, Notion",
    color: "green",
    initials: "JC"
  },
  {
    text: "Best recruitment tool we ever used.",
    name: "Priya Sharma",
    role: "Recruiting Lead, Figma",
    color: "purple",
    initials: "PS"
  },
  {
    text: "AI screening saved us hundreds of hours.",
    name: "Ali Khan",
    role: "HR Manager, Google",
    color: "orange",
    initials: "AK"
  }
];

const [current, setCurrent] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, 3000);

  return () => clearInterval(interval);
}, []);

  //  Auto change background
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000); // change every 4 sec

    return () => clearInterval(interval);
  }, []);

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

      {/*  HERO SECTION */}
<Box
  sx={{
    height: "85vh",
    position: "relative",
    display: "flex",
    alignItems: "center",
    backgroundImage: `url(${images[index]})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    transition: "background-image 1s ease-in-out"
  }}
>
  {/* Overlay */}
  <Box
    sx={{
      position: "absolute",
      width: "100%",
      height: "100%",
      background:
        "linear-gradient(90deg, rgba(25,118,210,0.95), rgba(25,118,210,0.7))"
    }}
  />

  {/* Content */}
  <Container
    sx={{
      position: "relative",
      color: "white",
      maxWidth: "650px" // ✅ better alignment
    }}
  >
    
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
      <Typography
        sx={{
          background: "rgba(255,255,255,0.2)",
          display: "inline-block",
          px: 2,
          py: 0.5,
          borderRadius: "20px",
          fontSize: "14px",
          mb: 2
        }}
      >
        AI-Powered Recruitment Platform
      </Typography>
    </motion.div>

    <Typography
      variant="h2"
      fontWeight="bold"
      sx={{ lineHeight: 1.2 }}
    >
      Hire Smarter,
    </Typography>

    <Typography
      variant="h2"
      fontWeight="bold"
      color="#bbdefb"
      sx={{ lineHeight: 1.2, mb: 2 }}
    >
      Faster & Better
    </Typography>

    <Typography
      sx={{
        mt: 2,
        maxWidth: "500px",
        fontSize: "18px",
        lineHeight: 1.6
      }}
    >
      The AI-powered recruitment management system that helps HR teams
      find, screen, and hire top talent 3x faster.
    </Typography>

    
      
   <Box sx={{ mt: 5, display: "flex", gap: 2, flexWrap: "wrap" }}>
  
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
  {/* 🔵 BROWSE JOBS BUTTON */}
  <Button
    variant="outlined"
    size="large"
    sx={{
      px: 5,
      py: 1.5,
      borderRadius: "12px",
      color: "#fff",
      borderColor: "#fff",
      fontWeight: "bold",
      letterSpacing: "0.5px",
      transition: "all 0.35s ease",

      "&:hover": {
        background: "linear-gradient(135deg, #1976d2, #42a5f5)",
        borderColor: "transparent",
        color: "#fff",
        transform: "translateY(-3px) scale(1.05)",
        boxShadow: "0 10px 25px rgba(25,118,210,0.4)"
      },

      "&:active": {
        transform: "scale(0.95)"
      }
    }}
    onClick={() => navigate("/jobs")}
  >
    Browse Jobs
  </Button>

</Box>
  </Container>
</Box>
     {/*  STATS SECTION */}
<Box
  sx={{
    py: 8,
    borderBottom: "1px solid #eee",
    background: "#f9fbff"
  }}
>
  <Container maxWidth="lg">
    
    {/*  FORCE FLEX INSTEAD OF GRID */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 2
      }}
    >
      
      {/* ITEM 1 */}
      <Box sx={{ flex: "1 1 200px", textAlign: "center" }}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          50K+
        </Typography>
        <Typography color="text.secondary">
          Active Candidates
        </Typography>
      </Box>

      {/* ITEM 2 */}
      <Box sx={{ flex: "1 1 200px", textAlign: "center" }}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          12K+
        </Typography>
        <Typography color="text.secondary">
          Job Openings
        </Typography>
      </Box>

      {/* ITEM 3 */}
      <Box sx={{ flex: "1 1 200px", textAlign: "center" }}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          500+
        </Typography>
        <Typography color="text.secondary">
          Companies
        </Typography>
      </Box>

      {/* ITEM 4 */}
      <Box sx={{ flex: "1 1 200px", textAlign: "center" }}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          94%
        </Typography>
        <Typography color="text.secondary">
          Placement Rate
        </Typography>
      </Box>

    </Box>
  </Container>
</Box>
      
{/*  FEATURES */}
<Container sx={{ py: 8 }}>
  <Box textAlign="center" mb={6}>
    
    <Typography
      sx={{
        border: "1px solid #1976d2",
        display: "inline-block",
        px: 2,
        py: 0.5,
        borderRadius: "20px",
        color: "#1976d2",
        mb: 3   // ⭐ gap increased (tag → heading)
      }}
    >
      Platform Features
    </Typography>

    <Typography variant="h4" fontWeight="bold" mb={3}>
      Everything you need to hire{" "}
      <span style={{ color: "#1976d2" }}>smarter</span>
    </Typography>

    <Typography mt={4} color="text.secondary" sx={{ lineHeight: 2 }}>
      From AI-powered screening to automated scheduling, RecruitAI handles
      the entire recruitment lifecycle.
    </Typography>

  </Box>

  {/* FLEXBOX 3 COLUMNS FIX */}
  <Box
    sx={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",   // ⭐ equal alignment center
      gap: 8,                     // ⭐ equal spacing between all cards
    }}
  >
    {[
      {
        title: <b>AI Resume Screening</b>,
        desc: "Automatically rank and filter candidates using advanced AI matching algorithms."
      },
      {
        title: <b>Smart Scheduling</b>,
        desc: "Automate interview scheduling with calendar sync and candidate availability."
      },
      {
        title: <b>Candidate Pipeline</b>,
        desc: "Visualize and manage your entire hiring funnel from application to offer."
      },
      {
        title: <b>Analytics Dashboard</b>,
        desc: "Real-time insights on time-to-hire, source quality, and team performance."
      },
      {
        title: <b>Team Collaboration</b>,
        desc: "Share feedback, scorecards, and decisions across your hiring team."
      },
      {
        title: <b>ATS Integration</b>,
        desc: "Seamlessly connect with your existing HR tools and applicant tracking systems."
      }
    ].map((item, i) => (
      <Box
        key={i}
        sx={{
          flex: "1 1 300px",   // ⭐ FIX: no overlap, responsive equal sizing
          maxWidth: "350px"
        }}
      >
        <Card
          sx={{
            p: 3,
            borderRadius: "15px",
            height: "100%",
            transition: "0.3s",
            cursor: "pointer",
            boxShadow: "0 5px 20px rgba(0,0,0,0.05)",

            "&:hover": {
              transform: "translateY(-10px)",
              boxShadow: "0 15px 40px rgba(0,0,0,0.15)"
            }
          }}
        >
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={1}>
              {item.title}
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {item.desc}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    ))}
  </Box>
</Container>
    
  {/* HOW IT WORKS */}
<Box
  sx={{
    py: 12,
    position: "relative",
    overflow: "hidden",
    background: "#f9fbff"
  }}
>
  {/* FULL SECTION BACKGROUND IMAGE */}
  <Box
    component="img"
    src="/images/handshake.png"
    alt="handshake"
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      opacity: 0.08,
      zIndex: 0,
      animation: "moveImage 6s ease-in-out infinite"
    }}
  />

  {/* LIGHT OVERLAY */}
  <Box
    sx={{
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(to bottom, rgba(255,255,255,0.92), rgba(249,251,255,0.96))",
      zIndex: 1
    }}
  />

  {/* IMAGE ANIMATION */}
  <style>
    {`
      @keyframes moveImage {
        0% {
          transform: scale(1) translateY(0px);
        }

        50% {
          transform: scale(1.03) translateY(-15px);
        }

        100% {
          transform: scale(1) translateY(0px);
        }
      }
    `}
  </style>

  {/* CONTENT */}
  <Container
    maxWidth="md"
    sx={{
      textAlign: "center",
      position: "relative",
      zIndex: 2
    }}
  >
    {/* TOP TAG */}
    <Typography
      sx={{
        border: "1px solid #4caf50",
        display: "inline-block",
        px: 2,
        py: 0.7,
        borderRadius: "30px",
        color: "#4caf50",
        mb: 2,
        fontWeight: 600,
        background: "rgba(255,255,255,0.7)",
        backdropFilter: "blur(10px)"
      }}
    >
      How It Works
    </Typography>

    {/* TITLE */}
    <Typography
      variant="h3"
      fontWeight="bold"
      mb={8}
      sx={{
        fontSize: { xs: "2rem", md: "3rem" },
        color: "#111"
      }}
    >
      Hire in 3 simple steps
    </Typography>

    {/* STEPS */}
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 7
      }}
    >
      {/* STEP 1 */}
      <Box>
        <Box
          sx={{
            width: 75,
            height: 75,
            borderRadius: "50%",
            border: "2px solid #90caf9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "auto",
            fontWeight: "bold",
            fontSize: "22px",
            color: "#1976d2",
            background: "#fff",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
          }}
        >
          01
        </Box>

        <Typography variant="h5" mt={3} fontWeight="bold">
          Post Your Job
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            maxWidth: "600px",
            margin: "auto",
            mt: 1.5,
            lineHeight: 1.8
          }}
        >
          Create a job listing in minutes. Our AI suggests
          optimal job descriptions.
        </Typography>
      </Box>

      {/* STEP 2 */}
      <Box>
        <Box
          sx={{
            width: 75,
            height: 75,
            borderRadius: "50%",
            background:
              "linear-gradient(135deg,#1976d2,#42a5f5)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "auto",
            fontWeight: "bold",
            fontSize: "22px",
            boxShadow: "0 10px 30px rgba(25,118,210,0.35)"
          }}
        >
          02
        </Box>

        <Typography variant="h5" mt={3} fontWeight="bold">
          AI Screens Candidates
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            maxWidth: "600px",
            margin: "auto",
            mt: 1.5,
            lineHeight: 1.8
          }}
        >
          Our AI ranks applicants by fit score, saving
          hours of manual work.
        </Typography>
      </Box>

      {/* STEP 3 */}
      <Box>
        <Box
          sx={{
            width: 75,
            height: 75,
            borderRadius: "50%",
            border: "2px solid #90caf9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "auto",
            fontWeight: "bold",
            fontSize: "22px",
            color: "#1976d2",
            background: "#fff",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
          }}
        >
          03
        </Box>

        <Typography variant="h5" mt={3} fontWeight="bold">
          Hire the Best
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            maxWidth: "600px",
            margin: "auto",
            mt: 1.5,
            lineHeight: 1.8
          }}
        >
          Collaborate, schedule interviews, and make
          data-driven hiring decisions.
        </Typography>
      </Box>
    </Box>
  </Container>
</Box>

{/*  TESTIMONIALS */}

<Box sx={{ py: 10 }}>
  <Container maxWidth="md">

    <Box textAlign="center" mb={5}>
      <Typography
        sx={{
          border: "1px solid #ccc",
          display: "inline-block",
          px: 2,
          py: 0.5,
          borderRadius: "20px",
          mb: 2
        }}
      >
        Customer Stories
      </Typography>

      <Typography variant="h4" fontWeight="bold">
        Trusted by top companies
      </Typography>
    </Box>

    <motion.div
      key={current}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card
        sx={{
          p: 4,
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
        }}
      >
        <Typography fontStyle="italic" fontSize="18px">
          “{testimonials[current].text}”
        </Typography>

        <Box mt={3} display="flex" justifyContent="center" alignItems="center">
          <Box
            sx={{
              width: 45,
              height: 45,
              borderRadius: "50%",
              background: testimonials[current].color,
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mr: 2,
              fontWeight: "bold"
            }}
          >
            {testimonials[current].initials}
          </Box>

          <Box textAlign="left">
            <Typography fontWeight="bold">
              {testimonials[current].name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {testimonials[current].role}
            </Typography>
          </Box>
        </Box>
      </Card>
    </motion.div>

  </Container>
</Box>
{/*  CTA SECTION (FIXED - MATCH HERO STYLE) */}
<Box
  sx={{
    height: "60vh",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    backgroundImage:
      "url(https://images.unsplash.com/photo-1497366216548-37526070297c)",
    backgroundSize: "cover",
    backgroundPosition: "center"
  }}
>
  {/*  BLUE OVERLAY */}
  <Box
    sx={{
      position: "absolute",
      width: "100%",
      height: "100%",
      background:
        "linear-gradient(90deg, rgba(25,118,210,0.95), rgba(25,118,210,0.7))"
    }}
  />

  {/* 🔥 CONTENT */}
  <Container sx={{ position: "relative", color: "white" }}>
    
    <Typography variant="h3" fontWeight="bold" mb={2}>
      Ready to transform your hiring?
    </Typography>

    <Typography fontSize="18px" mb={4}>
      Join 500+ companies using RecruitAI to hire smarter. 
      Get started with a free demo today.
    </Typography>

   <Box
  mb={3}
  display="flex"
  justifyContent="center"
  alignItems="center"
  flexWrap="wrap"
>
  
  {/* 🔵 REQUEST DEMO */}
  <Button
    variant="contained"
    size="large"
    sx={{
      px: 5,
      py: 1.5,
      borderRadius: "12px",
      background: "linear-gradient(135deg, #1976d2, #42a5f5)",
      color: "#fff",
      border: "2px solid transparent",
      mr: 2,
      mb: 1,
      fontWeight: "bold",
      letterSpacing: "0.5px",
      transition: "all 0.35s ease",

      "&:hover": {
        background: "transparent",
        color: "#fffcfc",
        border: "2px solid #fff",
        transform: "translateY(-3px) scale(1.05)",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
      },

      "&:active": {
        transform: "scale(0.95)",
        color: "#ff9800"
      }
    }}
    onClick={() => navigate("/request-demo")}
  >
    Request a Demo
  </Button>

  {/* 🔵 SIGN UP */}
  <Button
    variant="outlined"
    size="large"
    sx={{
      px: 5,
      py: 1.5,
      borderRadius: "12px",
      color: "#fff",
      borderColor: "#fff",
      mb: 1,
      fontWeight: "bold",
      letterSpacing: "0.5px",
      transition: "all 0.35s ease",

      "&:hover": {
        background: "linear-gradient(135deg, #1976d2, #42a5f5)",
        borderColor: "transparent",
        color: "#fff",
        transform: "translateY(-3px) scale(1.05)",
        boxShadow: "0 10px 25px rgba(25,118,210,0.4)"
      },

      "&:active": {
        transform: "scale(0.95)"
      }
    }}
    onClick={() => navigate("/auth")}
  >
    Sign Up Free
  </Button>

</Box>
    <Box
      display="flex"
      justifyContent="center"
      gap={4}
      flexWrap="wrap"
    >
      <Typography variant="body2">✔ No credit card required</Typography>
      <Typography variant="body2">✔ Free 14-day trial</Typography>
      <Typography variant="body2">✔ Cancel anytime</Typography>
    </Box>

  </Container>
</Box>
{/* 🔵 FOOTER */}
<Box sx={{ background: "#0b1120", color: "#cbd5e1", pt: 8, pb: 4 }}>
  <Container maxWidth="lg">

    <Grid container spacing={4}>

      {/* LEFT BRAND */}
      <Grid item xs={12} md={4}>
        <Box display="flex" alignItems="center" mb={2}>
          <Box
            sx={{
              width: 35,
              height: 35,
              borderRadius: "50%",
              background: "#1976d2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              mr: 1
            }}
          >
            ✦
          </Box>
          <Typography variant="h6" fontWeight="bold" color="white">
            RecruitAI
          </Typography>
        </Box>

        <Typography variant="body2">
          The AI-powered recruitment platform helping companies hire smarter,
          faster, and better.
        </Typography>
      </Grid>

      {/* PLATFORM LINKS */}
      <Grid item xs={6} md={2}>
        <Typography fontWeight="bold" color="white" mb={2}>
          Platform
        </Typography>
        <Typography variant="body2">Jobs</Typography>
        <Typography variant="body2">Candidates</Typography>
        <Typography variant="body2">Employers</Typography>
        <Typography variant="body2">Pricing</Typography>
        <Typography variant="body2">API</Typography>
      </Grid>

      {/* COMPANY LINKS */}
      <Grid item xs={6} md={2}>
        <Typography fontWeight="bold" color="white" mb={2}>
          Company
        </Typography>
        <Typography variant="body2">About</Typography>
        <Typography variant="body2">Blog</Typography>
        <Typography variant="body2">Careers</Typography>
        <Typography variant="body2">Press</Typography>
        <Typography variant="body2">Contact</Typography>
      </Grid>

      {/* NEWSLETTER */}
      <Grid item xs={12} md={4}>
        <Typography fontWeight="bold" color="white" mb={2}>
          Get HR insights delivered weekly
        </Typography>

        <Box display="flex">
          <Box
            component="input"
            placeholder="Enter your email"
            sx={{
              flex: 1,
              px: 2,
              py: 1,
              borderRadius: "8px 0 0 8px",
              border: "none",
              outline: "none"
            }}
          />
          <Button
            variant="contained"
            sx={{
              borderRadius: "0 8px 8px 0"
            }}
          >
            Subscribe
          </Button>
        </Box>
      </Grid>

    </Grid>

    {/* BOTTOM BAR */}
    <Box
      mt={6}
      pt={3}
      borderTop="1px solid #1e293b"
      display="flex"
      justifyContent="space-between"
      flexWrap="wrap"
    >
      <Typography variant="body2">
        © 2026 RecruitAI. All rights reserved.
      </Typography>

      <Box display="flex" gap={3}>
        <Typography variant="body2">Privacy Policy</Typography>
        <Typography variant="body2">Terms of Service</Typography>
        <Typography variant="body2">Cookie Policy</Typography>
      </Box>
    </Box>

  </Container>
</Box>
    </>
  );
  
}