import { TextField, Button } from "@mui/material";

export default function Contact() {
    return (
        <form className="w-50 mx-auto">
            <TextField fullWidth label="Name" margin="normal" />
            <TextField fullWidth label="Email" margin="normal" />
            <TextField fullWidth label="Fitness Goal" margin="normal" />
            <Button variant="contained" color="success" className="mt-3">
                Submit
            </Button>
        </form>
    );
}
