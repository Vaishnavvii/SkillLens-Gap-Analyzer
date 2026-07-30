import { useState } from "react";
import { Box, Button, Typography, Paper } from "@mui/material";
import { uploadResume } from "../services/api";

export default function UploadResume() {
  const [file, setFile] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    try {
      const message = await uploadResume(file);

      alert(message);

      // Optional: Clear selected file after successful upload
      setFile(null);

    } catch (error) {
      console.error(error);
      alert("Upload Failed!");
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      mt={5}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: 450,
          textAlign: "center",
        }}
      >
        <Typography variant="h5" mb={3}>
          Upload Your Resume (PDF)
        </Typography>

        <Button
          variant="contained"
          component="label"
          fullWidth
        >
          Choose Resume

          <input
            type="file"
            hidden
            accept=".pdf"
            onChange={handleFileChange}
          />
        </Button>

        {file && (
          <Typography mt={2} color="primary">
            Selected File: {file.name}
          </Typography>
        )}

        <Button
          variant="contained"
          color="success"
          fullWidth
          sx={{ mt: 3 }}
          onClick={handleUpload}
        >
          Upload Resume
        </Button>
      </Paper>
    </Box>
  );
}