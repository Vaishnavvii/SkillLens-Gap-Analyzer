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
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [role, setRole] = useState("Backend Developer");
  const [analysis, setAnalysis] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);

    event.target.value = "";
  };

  const handleUpload = async () => {
    setLoading(true);
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    if (file.type !== "application/pdf") {
      alert("Only pdf files are allowed.");
      setFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Resume file size must be less than 5 MB.");
      setFile(null);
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

      if (error.response) {
        alert(error.response.data || "Upload Failed!");
      } else {
        alert("Unable to connect to the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #FFF1F7 0%, #FCE7F3 45%, #FDF2F8 100%)",
        px: 2,
        py: 5,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 4,
          width: 550,
          borderRadius: 4,
          background: "#FFFFFF",
          border: "1px solid rgba(236, 72, 153, 0.15)",
          boxShadow: "0 15px 40px rgba(190, 24, 93, 0.12)",
        }}
      >
        <Typography
          variant="h4"
          fontWeight={800}
          sx={{
            textAlign: "center",
            mb: 1,
            background: "linear-gradient(90deg, #BE123C, #DB2777)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Upload Your Resume
        </Typography>

        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            mb: 3,
            color: "#6B4A5A",
          }}
        >
          Upload your resume and analyze your skills for your target role
        </Typography>

        <Box
          sx={{
            width: "50px",
            height: "3px",
            borderRadius: "10px",
            background: "linear-gradient(90deg, #E11D48, #EC4899)",
            mx: "auto",
            mb: 2,
          }}
        />

        <FormControl
          fullWidth
          sx={{
            mt: 2,
            mb: 3,

            "& .MuiInputLabel-root": {
              color: "#7A5A67",
            },

            "& .MuiInputLabel-root.Mui-focused": {
              color: "#DB2777",
            },

            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",

              "&:hover fieldset": {
                borderColor: "#EC4899",
              },

              "&.Mui-focused fieldset": {
                borderColor: "#DB2777",
                boxShadow: "0 0 0 3px rgba(219, 39, 119, 0.10)",
              },
            },
          }}
        >
          {" "}
          <InputLabel>Target Role</InputLabel>
          <Select
            value={role}
            label="Target Role"
            onChange={(e) => setRole(e.target.value)}
            sx={{
              color: "#6B4A5A",
              fontWeight: 600,

              "& .MuiSelect-icon": {
                color: "#DB2777",
              },
            }}
          >
            {ROLES.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          variant="contained"
          component="label"
          fullWidth
          sx={{
            background: "#F9A8D4",
            color: "#9D174D",
            fontWeight: 700,
            borderRadius: "12px",
            py: 1.4,
            boxShadow: "0 4px 14px rgba(225, 29, 72, 0.18)",
            transition: "all 0.25s ease",

            "&:hover": {
              background: "#F472B6",
              transform: "translateY(-2px)",
              boxShadow: "0 6px 16px rgba(225, 29, 72, 0.3)",
            },
          }}
        >
          Choose Resume
          <input type="file" hidden accept=".pdf" onChange={handleFileChange} />
        </Button>

        {file && (
          <Typography
            mt={2}
            sx={{
              color: "#9D174D",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            📄 Selected File: {file.name}
          </Typography>
        )}

        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 3,
            background: "linear-gradient(90deg, #E11D48, #EC4899)",
            color: "#FFFFFF",
            fontWeight: 700,
            borderRadius: "12px",
            py: 1.5,
            boxShadow: "0 4px 14px rgba(225, 29, 72, 0.18)",
            transition: "all 0.25s ease",

            "&:hover": {
              background: "linear-gradient(90deg, #BE123C, #DB2777)",
              transform: "translateY(-3px) scale(1.01)",
              boxShadow: "0 6px 16px rgba(225, 29, 72, 0.3)",
            },
          }}
          onClick={handleUpload}
          disabled={loading}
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
