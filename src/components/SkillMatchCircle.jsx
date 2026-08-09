import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Box } from "@mui/material";

export default function SkillMatchCircle({ percentage }) {
  const progress = useMotionValue(0);

  const rounded = useTransform(progress, (v) => Math.round(v));

  useEffect(() => {
    progress.set(0);
    const controls = animate(progress, percentage, {
      duration: 1.2,
      ease: "easeOut",
    });

    return controls.stop;
  }, [percentage, progress]);

  return (
    <Box sx={{ position: "relative", width: 180, height: 180 }}>
      <motion.svg width="180" height="180">
        <circle
          cx="90"
          cy="90"
          r="80"
          stroke="#e5e7eb"
          strokeWidth="12"
          fill="none"
        />
        <motion.circle
          cx="90"
          cy="90"
          r="80"
          stroke="#EC4899"
          strokeWidth="12"
          fill="none"
          strokeDasharray={2 * Math.PI * 80}
          strokeDashoffset={useTransform(
            progress,
            (v) => 2 * Math.PI * 80 * (1 - v / 100),
          )}
          strokeLinecap="round"
        />
      </motion.svg>

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        <motion.span>{rounded}</motion.span>%
      </Box>
    </Box>
  );
}
