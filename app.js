document.addEventListener("DOMContentLoaded", function () {

  console.log("Dashboard Loaded");

  // Chart
  const ctx = document.getElementById("chart");

  if (ctx) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['0', '5', '10', '15', '20'],
        datasets: [
          {
            data: [10, 40, 15, 38, 30],
            borderColor: '#3751FF',
            backgroundColor: 'rgba(55, 81, 255, 0.1)',
            fill: true
          }
        ]
      }
    });
  }

});