import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

const drawerWidth = 240;

const userGrowth = [
  { month: "Jan", users: 40 },
  { month: "Feb", users: 80 },
  { month: "Mar", users: 120 },
  { month: "Apr", users: 200 },
  { month: "May", users: 300 }
];

const companyGrowth = [
  { month: "Jan", companies: 10 },
  { month: "Feb", companies: 30 },
  { month: "Mar", companies: 60 },
  { month: "Apr", companies: 90 },
  { month: "May", companies: 120 }
];

const demoData = [
  { name: "Approved", value: 60 },
  { name: "Pending", value: 25 },
  { name: "Rejected", value: 15 }
];

const COLORS = ["#4caf50", "#ff9800", "#f44336"];

export default function Analytics() {
  return (
    <Box
  sx={{
    position: "fixed",
    top: "64px",
    left: `${drawerWidth}px`,
    right: 0,
    bottom: 0,

    px: 5,
    py: 4,

    // 🔥 PREMIUM GRADIENT
    background: `
      linear-gradient(
        135deg,
        #0b1120 0%,
        #0f172a 25%,
        #1b8ec4 65%,
        #1778cd 100%
      )
    `,

    overflowY: "auto"
  }}
>
      {/* HEADER */}
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={4}
        sx={{ color: "#fff", position: "relative" }}
      >
        Analytics Overview
      </Typography>

      {/* STATS */}
<Grid
  container
  spacing={5}   // 🔥 MORE GAP (was 3)
  alignItems="stretch"
  mb={5}
  sx={{
    position: "relative",
    maxWidth: "1100px",   // 🔥 slightly tighter center for better balance
    mx: "auto"
  }}
>
  {[
    { title: "Total Users", value: "450" },
    { title: "Total Companies", value: "120" },
    { title: "Demo Requests", value: "30" },
    { title: "Conversion Rate", value: "60%" }
  ].map((item, i) => (
    <Grid item xs={6} md={3} key={i} sx={{ display: "flex" }}>
      <Card
        sx={{
          width: "100%",
          height: 100,   // 🔥 slightly increased for breathing space
          borderRadius: 3,
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(12px)",
          color: "#fff",
          border: "1px solid rgba(255,255,255,0.2)",

          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",

          px: 2,  // 🔥 internal spacing added

          transition: "0.3s",

          "&:hover": {
            transform: "translateY(-5px)",
            boxShadow: "0 15px 35px rgba(0,0,0,0.25)"
          }
        }}
      >
        <Typography sx={{ fontSize: "12px", opacity: 0.8, mb: 0.5 }}>
          {item.title}
        </Typography>

        <Typography
          fontWeight="bold"
          sx={{ fontSize: "20px" }}
        >
          {item.value}
        </Typography>
      </Card>
    </Grid>
  ))}
</Grid>
<Box sx={{ height: 20 }} /> {/*  visual gap fix */}
      {/* CHARTS */}
      <Grid container spacing={4} alignItems="stretch">

        {/* USER GROWTH */}
        <Grid item xs={12} md={6} sx={{ display: "flex" }}>
          <Card sx={{
            width: "100%",
            borderRadius: 4,
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(12px)",
            color: "#fff"
          }}>
            <CardContent sx={{ flex: 1 }}>
              <Typography fontWeight="bold" mb={2}>
                User Growth
              </Typography>

              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={userGrowth}>
                  <XAxis dataKey="month" stroke="#fff" />
                  <YAxis stroke="#fff" />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#38bdf8" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* COMPANY GROWTH */}
        <Grid item xs={12} md={6} sx={{ display: "flex" }}>
          <Card sx={{
            width: "100%",
            borderRadius: 4,
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(12px)",
            color: "#fff"
          }}>
            <CardContent sx={{ flex: 1 }}>
              <Typography fontWeight="bold" mb={2}>
                Company Growth
              </Typography>

              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={companyGrowth}>
                  <XAxis dataKey="month" stroke="#fff" />
                  <YAxis stroke="#fff" />
                  <Tooltip />
                  <Line type="monotone" dataKey="companies" stroke="#22c55e" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* PIE CHART FIXED */}
        <Grid item xs={12} md={6} sx={{ display: "flex" }}>
          <Card sx={{
            width: "100%",
            borderRadius: 4,
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(12px)",
            color: "#fff"
          }}>
            <CardContent sx={{ flex: 1 }}>

              <Typography fontWeight="bold" mb={2}>
                Demo Requests Status
              </Typography>

              <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={demoData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      label
                    >
                      {demoData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index]} />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>

              {/* LEGEND */}
              <Box sx={{ display: "flex", justifyContent: "center", gap: 4 }}>
                {demoData.map((item, i) => (
                  <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box sx={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: COLORS[i]
                    }} />
                    <Typography variant="caption">
                      {item.name}
                    </Typography>
                  </Box>
                ))}
              </Box>

            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
}