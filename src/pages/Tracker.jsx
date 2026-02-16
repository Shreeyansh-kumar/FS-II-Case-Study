import { useState } from "react";
import { Button } from "@mui/material";

export default function Tracker() {
    const [steps, setSteps] = useState(0);

    return (
        <div className="text-center">
            <h2>Daily Activity Tracker</h2>
            <p className="lead mt-3">Track your daily movement</p>

            <h3 className="mt-4">{steps} steps</h3>

            <Button
                variant="contained"
                color="success"
                className="m-2"
                onClick={() => setSteps(steps + 500)}
            >
                +500 Steps
            </Button>

            <Button
                variant="outlined"
                color="success"
                className="m-2"
                onClick={() => setSteps(0)}
            >
                Reset
            </Button>
        </div>
    );
}
