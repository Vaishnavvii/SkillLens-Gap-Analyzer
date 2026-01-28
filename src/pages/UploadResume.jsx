import { Box, Button, Typography, Paper } from "@mui/material";

export default function UploadResume() {
    return (
       <Box display="flex" justifyContent="centre" mt={5}>
        <Paper sx={{ p: 4, width: 400 }}>
            <Typography variant="h6" mb={2}>
                Upload Your Resume (Pdf)
            </Typography>

            <Button variant="contained" component="label" fullWidth>
                Upload Resume 
                <input type="file" hidden/>
            </Button>
        </Paper>
       </Box>
    );
}