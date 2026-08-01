import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Chip,
} from "@mui/material";
import { uploadResume } from "../services/api";

export default function UploadResume() {
  const [file, setFile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [message, setMessage] = useState("");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    try {
      const response = await uploadResume(file);

      setMessage(response.message);
      setSkills(response.skills);

      alert(response.message);

      // Clear selected file after upload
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
      mt={5}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: 500,
        }}
      >
        <Typography
          variant="h5"
          gutterBottom
        >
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
          <Typography
            mt={2}
            color="primary"
          >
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

        {message && (
          <Typography
            mt={3}
            color="success.main"
            fontWeight="bold"
          >
            {message}
          </Typography>
        )}

        {skills.length > 0 && (
          <>
            <Typography
              variant="h6"
              mt={3}
              mb={2}
            >
              Extracted Skills
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              {skills.map((skill, index) => (
                <Chip
                  key={index}
                  label={skill}
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
}