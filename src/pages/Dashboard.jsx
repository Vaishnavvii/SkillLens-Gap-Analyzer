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
import DescriptionIcon from "@mui/icons-material/Description";
import WorkIcon from "@mui/icons-material/Work";
import InsightsIcon from "@mui/icons-material/Insights";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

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
    skillData.matchedSkills.length + skillData.missingSkills.length;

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
        <CircularProgress sx={{ color: "#EC4899" }} />{" "}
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
          background:
            "linear-gradient(135deg, #FFF1F7 0%, #FFF8FB 50%, #FFFFFF 100%)",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            maxWidth: 1200,
            mx: "auto",
            p: { xs: 3, md: 5 },

            borderRadius: "24px",

            background: "#ffffff",

            boxShadow: "0 15px 40px rgba(0,0,0,0.08)",

            border: "1px solid #E5E7EB",
          }}
        >
          {/* ---------- HEADER ---------- */}
          <Typography
            variant="h3"
            fontWeight={800}
            gutterBottom
            sx={{
              background: "linear-gradient(90deg, #E11D48, #EC4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            SkillLens Dashboard
          </Typography>

          <Typography
            color="text.secondary"
            mb={4}
            sx={{
              fontSize: "17px",
            }}
          >
            Upload your resume, analyze your skills, and discover the
            technologies you need to learn.
          </Typography>

          <Paper
            elevation={2}
            sx={{
              p: 3,
              mb: 4,

              borderRadius: "18px",

              background: "linear-gradient(135deg,#FFFFFF,#FFF7FA)",

              border: "1px solid #E3E8F5",

              boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
            }}
          >
            <Typography variant="h6" gutterBottom>
              Resume Summary
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={2}>
              Latest uploaded resume analysis
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "1fr 1fr",
                },
                gap: 2,
                mt: 3,
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: "#FFF7FA",
                }}
              >
                <DescriptionIcon sx={{ color: "#E11D48" }} />{" "}
                <Typography variant="body2" color="text.secondary">
                  Resume
                </Typography>
                <Typography fontWeight="bold">{resumeName}</Typography>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: "#FFF7FA",
                }}
              >
                <WorkIcon sx={{ color: "#EC4899" }} />
                <Typography variant="body2" color="text.secondary">
                  Target Role
                </Typography>

                <Typography fontWeight="bold">{role}</Typography>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: "#FFF7FA",
                }}
              >
                <InsightsIcon sx={{ color: "#DB2777" }} />
                <Typography variant="body2" color="text.secondary">
                  Total Skills
                </Typography>

                <Typography fontWeight="bold">{totalSkills}</Typography>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: "#FFF7FA",
                }}
              >
                <CalendarMonthIcon sx={{ color: "#BE185D" }} />
                <Typography variant="body2" color="text.secondary">
                  Uploaded On
                </Typography>

                <Typography fontWeight="bold">{uploadTime}</Typography>
              </Paper>
            </Box>
          </Paper>

          {/* ---------- ROLE SELECTOR ---------- */}
          <FormControl
            sx={{
              minWidth: 280,
              mb: 5,
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                backgroundColor: "#FFF7FA",
                "& fieldset": {
                  borderColor: "#F9A8D4",
                },
                "&:hover fieldset": {
                  borderColor: "#EC4899",
                },
              },
            }}
          >
            {" "}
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
                  borderRadius: "20px",
                  textAlign: "center",

                  background: "linear-gradient(135deg, #334155, #475569)",

                  color: "#fff",

                  boxShadow: "0 12px 30px rgba(225,29,72,0.72)",
                }}
              >
                <Typography variant="h6" fontWeight={600} mb={3} color="white">
                  Skill Match
                </Typography>

                <SkillMatchCircle percentage={skillData.matchPercentage} />

                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mt={2}
                  sx={{
                    color: "#ffffff",
                  }}
                >
                  {skillData.matchPercentage}% Match
                </Typography>
              </Paper>

              {/* ANALYTICS CARD */}
              <Paper
                elevation={2}
                sx={{
                  p: 4,
                  borderRadius: "20px",
                  textAlign: "center",

                  background: "linear-gradient(135deg, #334155, #475569)",
                  color: "#ffffff",

                  boxShadow: "0 12px 30px rgba(236,72,153,0.22)",
                }}
              >
                <Typography variant="h6" fontWeight={600} mb={3} color="white">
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
                sx={{
                  fontWeight: 600,
                  borderRadius: "12px",
                  px: 1.2,
                  py: 0.5,
                  fontSize: "14px",

                  backgroundColor: color === "success" ? "#FCE7F3" : "#FEE1F2",

                  color: color === "success" ? "#BE185D" : "#9F1239",

                  border:
                    color === "success"
                      ? "1px solid #F9A8D4"
                      : "1px solid #FECDD3",

                  "&:hover": {
                    transform: "scale(1.05)",
                    transition: "0.2s",
                  },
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
