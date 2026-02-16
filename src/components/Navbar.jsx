import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <AppBar position="static" color="success">
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    Fitness SPA
                </Typography>

                <Button color="inherit" component={Link} to="/">Home</Button>
                <Button color="inherit" component={Link} to="/workouts">Workouts</Button>
                <Button color="inherit" component={Link} to="/tracker">Tracker</Button>
                <Button color="inherit" component={Link} to="/contact">Contact</Button>
            </Toolbar>
        </AppBar>
    );
}
