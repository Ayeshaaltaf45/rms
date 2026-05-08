import { Box, Typography, Grid } from "@mui/material";
import GlassCard from "../../components/ui/GlassCard";
import LinearProgress from "@mui/material/LinearProgress";

export default function Dashboard() {
  return (
    <Box sx={{ p: 4, bgcolor: "#0f172a", minHeight: "100vh", color: "white" }}>
      <Typography variant="h4">HR Dashboard</Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {["Candidates", "Jobs", "Shortlisted"].map((t, i) => (
          <Grid item xs={12} md={4} key={i}>
            <GlassCard>
              <Typography>{t}</Typography>
              <Typography variant="h5">{Math.floor(Math.random() * 200)}</Typography>
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      <GlassCard sx={{ mt: 5 }}>
        <Typography variant="h6">AI Candidate Ranking</Typography>

        {[94, 88, 82, 76].map((score, i) => (
          <Box key={i} sx={{ mt: 2 }}>
            <Typography>Candidate {i + 1}</Typography>
            <LinearProgress value={score} variant="determinate" sx={{ mt: 1 }} />
          </Box>
        ))}
      </GlassCard>
    </Box>
  );
}