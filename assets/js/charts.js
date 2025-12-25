let chartInstance = null;

export function initChart() {
  const ctx = document.getElementById("chart").getContext("2d");
  
  // Default to GitHub data initially
  const initialData = getChartData("github");

  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: initialData.labels,
      datasets: [{
        label: "Growth",
        data: initialData.values,
        borderColor: "#6366f1",
        backgroundColor: "rgba(99, 102, 241, 0.1)",
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: "#334155" }, ticks: { color: "#94a3b8" } },
        x: { grid: { display: false }, ticks: { color: "#94a3b8" } }
      }
    }
  });

  // Listen for dropdown change
  document.getElementById("chartFilter").addEventListener("change", (e) => {
    const newData = getChartData(e.target.value);
    updateChart(newData);
  });
}

function getChartData(key) {
  const raw = JSON.parse(localStorage.getItem(`snap_${key}`)) || [];
  return {
    labels: raw.map(d => d.date.slice(4, 10)), // "Jan 01" format
    values: raw.map(d => d.value)
  };
}

export function updateChart(data) {
  if (!chartInstance) return;
  chartInstance.data.labels = data.labels;
  chartInstance.data.datasets[0].data = data.values;
  chartInstance.update();
}