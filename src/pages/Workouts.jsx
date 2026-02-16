import WorkoutCard from "../components/WorkoutCard";

export default function Workouts() {
    const workouts = [
        {
            name: "Morning Yoga Flow",
            duration: "30 mins",
            level: "Beginner",
            calories: "150 kcal",
        },
        {
            name: "HIIT Cardio Blast",
            duration: "20 mins",
            level: "Advanced",
            calories: "300 kcal",
        },
        {
            name: "Strength Training",
            duration: "45 mins",
            level: "Intermediate",
            calories: "400 kcal",
        },
    ];

    return (
        <>
            <h2 className="text-center mb-4">Workout Programs</h2>

            <div className="row">
                {workouts.map((w, i) => (
                    <div className="col-md-4 mb-4" key={i}>
                        <WorkoutCard {...w} />
                    </div>
                ))}
            </div>
        </>
    );
}
