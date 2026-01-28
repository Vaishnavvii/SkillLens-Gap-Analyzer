import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
       <AppBar position="static">
        <Toolbar>
            <typography variant="h6" sx={{ flexGrow: 1 }}>
                SkillLens
            </typography>

            <Button color="inherit" component={Link} to="/">
            Login
            </Button>
            <Button color="inherit" component={Link} to="/upload">
            Upload
            </Button>
            <Button color="inherit" component={Link} to="/dashboard">
            Dashboard
            </Button>
        </Toolbar>
       </AppBar>
    );
}