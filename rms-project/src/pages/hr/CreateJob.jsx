import React from "react";
import { TextField, Button, Typography } from "@mui/material";

const CreateJob = () => {
  return (
    <>
      <Typography variant="h4">Create Job</Typography>

      <TextField fullWidth label="Job Title" margin="normal" />
      <TextField fullWidth label="Description" margin="normal" multiline rows={4} />
      <TextField fullWidth label="Skills" margin="normal" />
      <TextField fullWidth label="Experience" margin="normal" />

      <Button variant="contained" sx={{ mt: 2 }}>
        Post Job
      </Button>
    </>
  );
};

export default CreateJob;