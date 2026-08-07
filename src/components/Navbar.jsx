import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "linear-gradient(90deg, #E11D48, #EC4899)",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 5 } }}>

        {/* LOGO */}
        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            fontWeight: 800,
            letterSpacing: "0.5px",
            color: "#FFFFFF",
            cursor: "default",
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.15",
          }}
        >
          SkillLens
        </Typography>

        {/* NAVIGATION */}
        <Box sx={{ display: "flex", gap: 1 }}>

          {!token ? (
            <>
              <Button
                component={Link}
                to="/"
                sx={{
                  color: "#9D174D",
                  backgroundColor: "#FFF7FB",
                  fontWeight: 700,
                  borderRadius: "12px",
                  px: 2.5,
                  boxShadow: "0 4px 12px rgba(255, 255, 255, 0.2)",
                  transition: "all 0.25 ease",

                  "&:hover": {
                    backgroundColor: "#FCE7F3",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 16px rgba(255, 255, 255, 0.3)",
                  },
                }}
              >
                Login
              </Button>

              <Button
                component={Link}
                to="/register"
                sx={{
                  color: "#9D174D",
                  backgroundColor: "#FFFFFF",
                  fontWeight: 700,
                  borderRadius: "10px",
                  px: 2,

                  "&:hover": {
                    backgroundColor: "#FFF1F7",
                  },
                }}
              >
                Register
              </Button>
            </>
          ) : (
            <>
              <Button
                component={Link}
                to="/upload"
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 600,
                  borderRadius: "10px",
                  px: 2,

                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.15)",
                  },
                }}
              >
                Upload
              </Button>

              <Button
                component={Link}
                to="/dashboard"
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 600,
                  borderRadius: "10px",
                  px: 2,

                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.15)",
                  },
                }}
              >
                Dashboard
              </Button>

              <Button
                onClick={handleLogout}
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 600,
                  borderRadius: "10px",
                  px: 2,

                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.15)",
                  },
                }}
              >
                Logout
              </Button>
            </>
          )}

        </Box>
      </Toolbar>
    </AppBar>
  );
}