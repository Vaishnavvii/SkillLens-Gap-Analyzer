import { useEffect, useState, useCallback } from "react";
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
import { fetchSkillGap } from "../services/api";

const ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
];

export default function Dashboard() {
  const [role, setRole] = useState(ROLES[0]);

  const [skillData, setSkillData] = useState({
    matchPercentage: 0,
    matchedSkills: [],
    missingSkills: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ---------- FETCH DATA ---------- */
  const loadSkillData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      // ✅ PASS ROLE HERE
      const data = await fetchSkillGap(role);

      setSkillData(data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze skills. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [role]);

  useEffect(() => {
    loadSkillData();
  }, [loadSkillData]);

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
          Analyzing your skills...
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
          <Typography
            variant="h4"
            fontWeight={700}
            gutterBottom
          >
            Skill Gap Dashboard
          </Typography>

          <Typography
            color="text.secondary"
            mb={4}
          >
            Analyze your skills and identify gaps for your target role
          </Typography>

          {/* ---------- ROLE SELECTOR ---------- */}
          <FormControl sx={{ minWidth: 280, mb: 5 }}>
            <Select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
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
                  background:
                    "linear-gradient(135deg, #ecfeff, #eef2ff)",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={600}
                  mb={3}
                >
                  Skill Match
                </Typography>

                <SkillMatchCircle
                  percentage={skillData.matchPercentage}
                />
              </Paper>

              {/* ANALYTICS CARD */}
              <Paper
                elevation={2}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  textAlign: "center",
                  background:
                    "linear-gradient(135deg, #f0fdf4, #ecfeff)",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={600}
                  mb={3}
                >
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
        <Typography
          variant="h6"
          fontWeight={600}
          mb={2}
        >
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
            <Typography color="text.secondary">
              No skills available
            </Typography>
          )}
        </Box>
      </Box>
    </motion.div>
  );
}