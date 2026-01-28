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
} from "@mui/material";

import SkillMatchCircle from "../components/SkillMatchCircle";
import SkillAnalyticsChart from "../components/SkillAnalyticsChart";
import { fetchSkillGap } from "../services/api";

const ROLES = ["Frontend Developer", "Backend Developer", "DevOps Engineer"];

export default function Dashboard() {
  const [role, setRole] = useState(ROLES[0]);
  const [skillData, setSkillData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSkillData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
        }}
      >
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
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Box
        sx={{
          minHeight: "100vh",
          p: 4,
          background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            maxWidth: 1100,
            mx: "auto",
            p: 4,
            borderRadius: 4,
          }}
        >
          {/* HEADER */}
          <Typography variant="h4" fontWeight={700} mb={1}>
            Skill Gap Dashboard
          </Typography>

          <Typography color="text.secondary" mb={4}>
            Analyze your skills and identify gaps for your target role
          </Typography>

          {/* ROLE SELECTOR */}
          <FormControl sx={{ mb: 5, minWidth: 280 }}>
            <Select value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* ===== CHARTS SECTION ===== */}
          <motion.div
            key={role}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 4,
                mb: 6,
              }}
            >
              {/* Skill Match */}
              <Paper
                elevation={2}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: "center",
                  background: "linear-gradient(135deg, #ecfeff, #eef2ff)",
                }}
              >
                <Typography variant="h6" fontWeight={600} mb={2}>
                  Skill Match
                </Typography>
                <SkillMatchCircle
                  percentage={skillData?.matchPercentage ?? 0}
                />
              </Paper>

              {/* Skill Distribution */}
              <Paper
                elevation={2}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: "center",
                  background: "linear-gradient(135deg, #f0fdf4, #ecfeff)",
                }}
              >
                <Typography variant="h6" fontWeight={600} mb={2}>
                  Skill Distribution
                </Typography>
                <SkillAnalyticsChart
                  matched={skillData.matchedSkills.length}
                  missing={skillData.missingSkills.length}
                />
              </Paper>
            </Box>
          </motion.div>

          {/* ===== SKILLS ===== */}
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

/* ---------- REUSABLE SKILL SECTION ---------- */
function SkillSection({ title, skills = [], color }) {
  return (
    <motion.div
      key={title + skills.join(",")}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Box mb={4}>
        <Typography variant="h6" fontWeight={600} mb={1}>
          {title}
        </Typography>

        {skills.length === 0 ? (
          <Typography color="text.secondary">No data available</Typography>
        ) : (
          skills.map((skill) => (
            <Chip
              key={skill}
              label={skill}
              color={color}
              sx={{ m: 0.5, fontWeight: 500, borderRadius: 1 }}
            />
          ))
        )}
      </Box>
    </motion.div>
  );
}
