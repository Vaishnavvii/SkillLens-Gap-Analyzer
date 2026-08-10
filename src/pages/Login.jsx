import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    if(!email.trimEnd() || !password.trimEnd()) {
      alert("Please enter you email and password.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          email,
          password,
        },
      );

      console.log("LOGIN RESPONSE:", response.data);

      // Save JWT Token
      localStorage.setItem("token", response.data.token);

      alert("Login Successful!");

      // Redirect to Dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Invalid Email or Password");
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
          width: 380,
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
          Welcome Back
        </Typography>

        <Typography
          variant="body2"
          color="#6B4A5A"
          sx={{
            textAlign: "center",
            mb: 3,
          }}
        >
          Login to continue to SkillLens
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

        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",

              "&:hover fieldset": {
                borderColor: "#EC4899",
              },

              "&.Mui-focused fieldset": {
                borderColor: "#DB2777",
                boxShadow: "0 0 0 3px rgba(219, 39, 119, 0.10)",
              },

              "&MuiInputLabel-root": {
                color: "#7A5A67",
              },
            },

            "& .MuiInputLabel-root.Mui-focused": {
              color: "#DB2777",
            },
          }}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",

              "&:hover fieldset": {
                borderColor: "#EC4899",
              },

              "&.Mui-focused fieldset": {
                borderColor: "#DB2777",
                boxShadow: "0 0 0 3px rgba(219, 39, 119, 0.10)",
              },

              "& .MuiInputLabel-root": {
                color: "#7A5A67",
              },
            },

            "& .MuiInputLabel-root.Mui-focused": {
              color: "#DB2777",
            },
          }}
        />
        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 2,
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
          onClick={handleLogin}
        >
          Login
        </Button>
        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            mt: 2,
            color: "#7A5A67",
          }}
        >
          🔒 Your login is securely protected
        </Typography>

        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            mt: 2,
            color: "#7A5A67",
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "#DB2777",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Register here
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
