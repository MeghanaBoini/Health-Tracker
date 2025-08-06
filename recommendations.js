
function generateRecommendations() {
    const storedData = JSON.parse(localStorage.getItem("healthData")) || {};
    const date = new Date().toISOString().split("T")[0];
    const data = storedData[date];

    if (data) {
        const name = data.name || "User"; // Fallback to "User" if the name isn't available
        const gender = data.gender; // Gender from user input
    
        // Recommended values based on gender
        let recommendedValues = {
            water: 0,
            calorieIntake: 0,
            calorieBurn: 0,
            sleep: 8,
            exercise: "30 minutes",
            steps: 0,
        };

        if (gender === "Male") {
            recommendedValues = {
                water: 3.7, // liters
                calorieIntake: 2500, // calories/day
                calorieBurn: 2500, // calories/day
                sleep: 8, // hours
                exercise: "30 minutes",
                steps: 10000, // steps/day
            };
        } else if (gender === "Female") {
            recommendedValues = {
                water: 2.7, // liters
                calorieIntake: 2000, // calories/day
                calorieBurn: 2000, // calories/day
                sleep: 8, // hours
                exercise: "30 minutes",
                steps: 8000, // steps/day
            };
        }

        // Calculate the differences
        const differences = {
            water: (recommendedValues.water - data.water).toFixed(2),
            calorieIntake: recommendedValues.calorieIntake - data.food,
            calorieBurn: recommendedValues.calorieBurn - data.caloriesBurned,
            sleep: (recommendedValues.sleep - data.sleep).toFixed(2),
            steps: recommendedValues.steps - data.steps,
        };

        // Generate recommendation messages
        const messages = [];
        if (differences.water > 0) {
            messages.push(`Drink ${differences.water} more liters of water.`);
        }
        if (differences.calorieIntake > 0) {
            messages.push(`Consume ${differences.calorieIntake} more calories.`);
        } else if (differences.calorieIntake < 0) {
            messages.push(`Reduce calorie intake by ${Math.abs(differences.calorieIntake)} calories.`);
        }
        if (differences.calorieBurn > 0) {
            messages.push(`Burn ${differences.calorieBurn} more calories.`);
        }
        if (differences.sleep > 0) {
            messages.push(`Get ${differences.sleep} more hours of sleep.`);
        }
        if (differences.steps > 0) {
            messages.push(`Take ${differences.steps} more steps.`);
        }

        document.getElementById("recommendation-output").innerHTML = `
            <h3>Recommendations for ${name}</h3>
            <ul>
                ${messages.map((msg) => `<li>${msg}</li>`).join("")}
            </ul>
            <p><strong>General Advice:</strong> Include more fruits, vegetables, and whole grains in your diet.</p>
        `;
    } else {
        document.getElementById("recommendation-output").innerText = "No health data found for today.";
    }
}

// Load recommendations on page load
window.onload = generateRecommendations;
