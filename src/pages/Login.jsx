import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Login() {
  return (
    <Box
      display="flex"
      justifyContent="centre"
      alignItems="centre"
      height="80vh"
    >
      <Paper elevation={3} sx={{ p: 4, width: 350 }}>
        <Typography variant="h5" textAlign="centre" mb={2}>
          Login to SkillLens
        </Typography>

        <TextField label="Email" fullWidth margin="normal" />

        <TextField label="Password" type="password" fullWidth margin="normal" />

        <Button variant="contained" fullWidth sx={{ mt: 2 }}>
          Login
        </Button>
      </Paper>
    </Box>
  );
}
