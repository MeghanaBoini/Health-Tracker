
document.getElementById("data-form").addEventListener("submit", function (event) {
    event.preventDefault();
    
    const date = document.getElementById("date").value;
    const name = document.getElementById("name").value;
    const age = parseInt(document.getElementById("age").value, 10);
    const gender = document.getElementById("gender").value;
    const water = parseFloat(document.getElementById("water").value);
    const food = parseInt(document.getElementById("food").value, 10);
    const caloriesBurned = parseInt(document.getElementById("calories-burned").value, 10);
    const steps = parseInt(document.getElementById("steps").value, 10);
    const sleep = parseFloat(document.getElementById("sleep").value);
    const height = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weight").value);

    const healthData = JSON.parse(localStorage.getItem("healthData")) || {};
    healthData[date] = { name, age, gender, water, food, caloriesBurned, steps, sleep, height, weight };

    localStorage.setItem("healthData", JSON.stringify(healthData));

    alert("Health details saved successfully!");
    this.reset();
});


// Function to generate daily report with pie chart
function viewDailyReport() {
    const date = new Date().toISOString().split("T")[0];
    const storedData = JSON.parse(localStorage.getItem("healthData")) || {};
    const data = storedData[date];

    if (data) {
        const name = data.name || "User";
        const gender = data.gender || "Not specified";
        const bmi = (data.weight / ((data.height / 100) ** 2)).toFixed(2);
        document.getElementById("report-output").innerHTML = `
            <h3>Daily Report for ${name}</h3>
            <p>Gender: ${gender}</p>
            <p>Water Intake: ${data.water} liters</p>
            <p>Calories Consumed: ${data.food}</p>
            <p>Calories Burned: ${data.caloriesBurned}</p>
            <p>Steps Taken: ${data.steps}</p>
            <p>Hours of Sleep: ${data.sleep}</p>
            <p>Height: ${data.height} cm</p>
            <p>Weight: ${data.weight} kg</p>
            <p><strong>BMI: ${bmi}</strong></p>
        `;

        const dailyData = [data.water, data.food, data.caloriesBurned, data.steps, data.sleep];
        const labels = ["Water (liters)", "Calories Consumed", "Calories Burned", "Steps Taken", "Sleep (hours)"];
        createPieChart("dailyGraph", labels, dailyData);
    } else {
        document.getElementById("report-output").innerText = "No data available for today.";
    }
}

// Function to generate weekly report with pie charts
function viewWeeklyReport() {
    const storedData = JSON.parse(localStorage.getItem("healthData")) || {};
    const currentDate = new Date();
    let weeklyData = [];

    for (let i = 0; i < 7; i++) {
        const date = new Date(currentDate);
        date.setDate(currentDate.getDate() - i);
        const formattedDate = date.toISOString().split("T")[0];
        if (storedData[formattedDate]) {
            weeklyData.push({ date: formattedDate, ...storedData[formattedDate] });
        }
    }

    if (weeklyData.length > 0) {
        const totalData = {
            water: 0,
            food: 0,
            caloriesBurned: 0,
            steps: 0,
            sleep: 0,
        };

        weeklyData.forEach((day) => {
            totalData.water += day.water;
            totalData.food += day.food;
            totalData.caloriesBurned += day.caloriesBurned;
            totalData.steps += day.steps;
            totalData.sleep += day.sleep;
        });

        const avgData = {
            water: (totalData.water / 7).toFixed(2),
            food: (totalData.food / 7).toFixed(0),
            caloriesBurned: (totalData.caloriesBurned / 7).toFixed(0),
            steps: (totalData.steps / 7).toFixed(0),
            sleep: (totalData.sleep / 7).toFixed(2),
        };

        document.getElementById("report-output").innerHTML = `

            <h3>Weekly Report</h3>
            <p>Average Water Intake: ${avgData.water} liters</p>
            <p>Average Calories Consumed: ${avgData.food}</p>
            <p>Average Calories Burned: ${avgData.caloriesBurned}</p>
            <p>Average Steps Taken: ${avgData.steps}</p>
            <p>Average Hours of Sleep: ${avgData.sleep}</p>
        `;

        const weeklyValues = [avgData.water, avgData.food, avgData.caloriesBurned, avgData.steps, avgData.sleep];
        const labels = ["Water (liters)", "Calories Consumed", "Calories Burned", "Steps Taken", "Sleep (hours)"];
        createPieChart("weeklyGraph", labels, weeklyValues);
    } else {
        document.getElementById("report-output").innerText = "No data available for the past week.";
    }
}

//Function to create pie chart
function createPieChart(canvasId, labels, data) {
    const ctx = document.getElementById(canvasId).getContext("2d");
    new Chart(ctx, {
        type: "pie",
        data: {
            labels: labels,
            datasets: [
                {
                    data: data,
                    backgroundColor: ["#ff6384", "#36a2eb", "#cc65fe", "#ffce56", "#4bc0c0"],
                    hoverBackgroundColor: ["#ff6384", "#36a2eb", "#cc65fe", "#ffce56", "#4bc0c0"],
                },
            ],
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "top",
                },
                tooltip: {
                    callbacks: {
                        label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw}`,
                    },
                },
            },
                
        },
    });
}


