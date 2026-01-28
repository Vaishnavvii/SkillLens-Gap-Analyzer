import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography } from "@mui/material";

const COLORS = ["#22c55e", "#ef4444"]; // green & red

export default function SkillAnalyticsChart({ matched, missing }) {
  const data = [
    { name: "Matched Skills", value: matched },
    { name: "Missing Skills", value: missing },
  ];

  return (
    <Box sx={{ width: "100%", height: 300 }}>
      <Typography
        variant="h6"
        sx={{ mb: 2, fontWeight: 600, textAlign: "center" }}
      >
        
      </Typography>

      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
}
