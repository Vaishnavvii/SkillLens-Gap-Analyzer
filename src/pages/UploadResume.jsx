import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { uploadResume } from "../services/api";
import { useNavigate } from "react-router-dom";

const ROLES = ["Frontend Developer", "Backend Developer", "DevOps Engineer"];

export default function UploadResume() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const [role, setRole] = useState("Backend Developer");
  const [analysis, setAnalysis] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    try {
      const response = await uploadResume(file, role);

      console.log(response);

      localStorage.setItem("skillAnalysis", JSON.stringify(response));

      // Save selected role
      localStorage.setItem("selectedRole", role);

      localStorage.setItem("resumeName", file.name);

      localStorage.setItem("uploadTime", new Date().toLocaleString());

      console.log("Resume Name:", localStorage.getItem("resumeName"));
console.log("Role:", localStorage.getItem("selectedRole"));
console.log("Upload Time:", localStorage.getItem("uploadTime"));

      setAnalysis(response);

      alert("Resume uploaded and analyzed successfully!");

      setFile(null);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Upload Failed!");
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={5}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: 550,
        }}
      >
        <Typography variant="h5" gutterBottom>
          Upload Your Resume
        </Typography>

        <FormControl fullWidth sx={{ mt: 2, mb: 3 }}>
          <InputLabel>Target Role</InputLabel>

          <Select
            value={role}
            label="Target Role"
            onChange={(e) => setRole(e.target.value)}
          >
            {ROLES.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button variant="contained" component="label" fullWidth>
          Choose Resume
          <input type="file" hidden accept=".pdf" onChange={handleFileChange} />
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

        {analysis && (
          <>
            <Typography variant="h6" mt={4} color="success.main">
              Skill Match: {analysis.matchPercentage}%
            </Typography>

            <Typography variant="h6" mt={3} mb={1}>
              ✅ Matched Skills
            </Typography>

            <Box display="flex" flexWrap="wrap" gap={1}>
              {analysis.matchedSkills.map((skill) => (
                <Chip key={skill} label={skill} color="success" />
              ))}
            </Box>

            <Typography variant="h6" mt={3} mb={1}>
              ❌ Missing Skills
            </Typography>

            <Box display="flex" flexWrap="wrap" gap={1}>
              {analysis.missingSkills.map((skill) => (
                <Chip key={skill} label={skill} color="error" />
              ))}
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
}
