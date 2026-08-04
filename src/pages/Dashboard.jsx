import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  Box,
  Typography,
  Paper,
  Chip,
  FormControl,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";

import SkillMatchCircle from "../components/SkillMatchCircle";
import SkillAnalyticsChart from "../components/SkillAnalyticsChart";

const ROLES = ["Frontend Developer", "Backend Developer", "DevOps Engineer"];

export default function Dashboard() {
  const [role, setRole] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [uploadTime, setUploadTime] = useState("");
  const [skillData, setSkillData] = useState({
    matchPercentage: 0,
    matchedSkills: [],
    missingSkills: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const totalSkills =
  skillData.matchedSkills.length +
  skillData.missingSkills.length;

  /* ---------- FETCH DATA ---------- */
  useEffect(() => {
    try {
      const analysis = localStorage.getItem("skillAnalysis");

      if (!analysis) {
        setError("Please upload your resume first.");
        return;
      }

      setSkillData(JSON.parse(analysis));

      setRole(localStorage.getItem("selectedRole") || "");

      setResumeName(localStorage.getItem("resumeName") || "");

      setUploadTime(localStorage.getItem("uploadTime") || "");
    } catch (error) {
      console.error(error);
      setError("Failed to load analysis.");
    } finally {
      setLoading(false);
    }
  }, []);

  /* ---------- LOADING ---------- */
  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
        }}
      >
        <CircularProgress />
        <Typography variant="h6" color="text.secondary">
          Analyzing your resume...
        </Typography>
      </Box>
    );
  }

  /* ---------- ERROR ---------- */
  if (error) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography color="error" variant="h6">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Box
        sx={{
          minHeight: "100vh",
          p: { xs: 2, md: 4 },
          background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            maxWidth: 1200,
            mx: "auto",
            p: { xs: 3, md: 5 },
            borderRadius: 4,
          }}
        >
          {/* ---------- HEADER ---------- */}
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Skill Gap Dashboard
          </Typography>

          <Typography color="text.secondary" mb={4}>
            Analyze your skills and identify gaps for your target role
          </Typography>

          <Paper
            elevation={2}
            sx={{
              p: 3,
              mb: 4,
              borderRadius: 3,
              backgroundColor: "#f8fafc",
            }}
          >
            <Typography variant="h6" gutterBottom>
              Resume Summary
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={2}>
              Latest uploaded resume analysis
            </Typography>

            <Typography>
              <strong>📄 Resume:</strong> {resumeName}
            </Typography>

            <Typography>
              <strong>🎯 Target Role:</strong> {role}
            </Typography>

            <Typography>
  <strong>📊 Total Skills:</strong> {totalSkills}
</Typography>

            <Typography>
              <strong>📅 Uploaded On:</strong> {uploadTime}
            </Typography>
          </Paper>

          {/* ---------- ROLE SELECTOR ---------- */}
          <FormControl sx={{ minWidth: 280, mb: 5 }}>
            <Select value={role} displayEmpty disabled>
              {ROLES.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* ---------- CHART SECTION ---------- */}
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "1fr 1fr",
                },
                gap: 4,
                mb: 6,
              }}
            >
              {/* MATCH CARD */}
              <Paper
                elevation={2}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  textAlign: "center",
                  background: "linear-gradient(135deg, #ecfeff, #eef2ff)",
                }}
              >
                <Typography variant="h6" fontWeight={600} mb={3}>
                  Skill Match
                </Typography>

                <SkillMatchCircle percentage={skillData.matchPercentage} />

                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mt={2}
                  color="primary"
                >
                  {skillData.matchPercentage}% Match
                </Typography>
              </Paper>

              {/* ANALYTICS CARD */}
              <Paper
                elevation={2}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  textAlign: "center",
                  background: "linear-gradient(135deg, #f0fdf4, #ecfeff)",
                }}
              >
                <Typography variant="h6" fontWeight={600} mb={3}>
                  Skill Distribution
                </Typography>

                <SkillAnalyticsChart
                  matched={skillData.matchedSkills.length}
                  missing={skillData.missingSkills.length}
                />
              </Paper>
            </Box>
          </motion.div>

          {/* ---------- SKILL SECTIONS ---------- */}
          <SkillSection
            title="✅ Matched Skills"
            skills={skillData.matchedSkills}
            color="success"
          />

          <SkillSection
            title="❌ Missing Skills"
            skills={skillData.missingSkills}
            color="error"
          />
        </Paper>
      </Box>
    </motion.div>
  );
}

/* ---------- SKILL SECTION ---------- */
function SkillSection({ title, skills, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box mb={4}>
        <Typography variant="h6" fontWeight={600} mb={2}>
          {title}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          {skills.length > 0 ? (
            skills.map((skill) => (
              <Chip
                key={skill}
                label={skill}
                color={color}
                sx={{
                  fontWeight: 500,
                  borderRadius: 2,
                  px: 1,
                }}
              />
            ))
          ) : (
            <Typography color="text.secondary" fontStyle="italic">
              No skills found.
            </Typography>
          )}
        </Box>
      </Box>
    </motion.div>
  );
}
