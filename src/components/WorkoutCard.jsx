import { Card, CardContent, Typography, Chip } from "@mui/material";

export default function WorkoutCard({ name, duration, level, calories }) {
    return (
        <Card className="shadow h-100">
            <CardContent>
                <Typography variant="h6">{name}</Typography>

                <Typography variant="body2" className="mt-2">
                    Duration: {duration}
                </Typography>

                <Typography variant="body2">
                    Calories Burned: {calories}
                </Typography>

                <div className="mt-3">
                    <Chip label={level} color="success" />
                </div>
            </CardContent>
        </Card>
    );
}
