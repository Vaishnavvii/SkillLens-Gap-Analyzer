import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Header() {
    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6">
                    SkillLens - Skill Gap Analyzer
                </Typography>
            </Toolbar>
        </AppBar>
    );
}