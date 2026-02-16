import { Button } from "@mui/material";

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <div className="text-center p-5 bg-light rounded">
                <h1 className="fw-bold">Fitness & Wellness Hub</h1>
                <p className="lead mt-3">
                    Your personalized platform for workouts, health tracking, and a
                    better lifestyle.
                </p>

                <Button variant="contained" color="success" size="large" className="mt-3">
                    Start Your Journey
                </Button>
            </div>

            {/* Features Section */}
            <div className="row mt-5 text-center">
                <div className="col-md-4">
                    <h5>🏋️ Guided Workouts</h5>
                    <p>Professionally designed workout plans for all fitness levels.</p>
                </div>

                <div className="col-md-4">
                    <h5>📊 Activity Tracking</h5>
                    <p>Track your daily steps and stay motivated.</p>
                </div>

                <div className="col-md-4">
                    <h5>💬 Expert Support</h5>
                    <p>Get guidance from certified fitness trainers.</p>
                </div>
            </div>
        </>
    );
}
