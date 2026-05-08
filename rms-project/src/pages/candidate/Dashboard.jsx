import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const CandidateDashboard = () => {
  return (
    <Card>
      <CardContent>
        <Typography>Frontend Developer</Typography>
        <Typography>Status: Shortlisted</Typography>
        <Typography>Score: 85</Typography>
      </CardContent>
    </Card>
  );
};

export default CandidateDashboard;