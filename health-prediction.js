// health-prediction.js

// Function to simulate daily and weekly report views
function viewDailyReport() {
    const reportOutput = document.getElementById('report-output');
    reportOutput.innerHTML = '<p>Daily Report: Water intake - 2L, Steps - 8000, Calories - 1800.</p>';
}

function viewWeeklyReport() {
    const reportOutput = document.getElementById('report-output');
    reportOutput.innerHTML = '<p>Weekly Report: Average water intake - 2.1L, Steps - 9000/day, Calories - 1900/day.</p>';
}

// Function to create a pie chart with user input values
function renderPieChart() {
    const ctx = document.getElementById('healthChart').getContext('2d');

    // Example user-input values; you can replace these with dynamic inputs
    const userInputData = {
        waterIntake: 1.8, // Liters
        caloriesConsumed: 2200, // Calories
        caloriesBurned: 1600, // Calories
        stepsTaken: 7000, // Steps
        sleep: 7 // Hours
    };

    const chartData = {
        labels: ['Water Intake (L)', 'Calories Consumed', 'Calories Burned', 'Steps (in 1000s)', 'Sleep (Hours)'],
        datasets: [{
            label: 'Health Metrics',
            data: [
                userInputData.waterIntake,
                userInputData.caloriesConsumed / 1000, // Normalize for visualization
                userInputData.caloriesBurned / 1000,
                userInputData.stepsTaken / 1000,
                userInputData.sleep
            ],
            backgroundColor: [
                'rgba(54, 162, 235, 0.6)', // Blue
                'rgba(255, 99, 132, 0.6)', // Red
                'rgba(255, 206, 86, 0.6)', // Yellow
                'rgba(75, 192, 192, 0.6)', // Green
                'rgba(153, 102, 255, 0.6)'  // Purple
            ],
            borderColor: [
                'rgba(54, 162, 235, 1)',
                'rgba(255, 99, 132, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)'
            ],
            borderWidth: 1
        }]
    };

    new Chart(ctx, {
        type: 'pie',
        data: chartData,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const label = context.label || '';
                            const value = context.raw;
                            return `${label}: ${value}`;
                        }
                    }
                }
            }
        }
    });
}

// Render the pie chart on page load
window.onload = function () {
    renderPieChart();
};
