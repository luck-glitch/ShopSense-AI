let predictionRecords = [];
let predictionChart = null;

async function loadPredictions() {

    try {

        const response = await fetch("/api/predictions");
        const data = await response.json();

        if (!response.ok || !Array.isArray(data)) {
            throw new Error(data.error || "Unable to load predictions");
        }

        predictionRecords = data;

        const counts = {
            Low: 0,
            Medium: 0,
            High: 0
        };

        data.forEach(item => {

            const level = String(item.risk_level || "").trim();

            if (counts[level] !== undefined) {
                counts[level]++;
            }

        });

        document.getElementById("lowCount").textContent = counts.Low;
        document.getElementById("mediumCount").textContent = counts.Medium;
        document.getElementById("highCount").textContent = counts.High;

        displayPredictions(data);
        createPredictionChart(counts);
        displayRiskSummary(counts);

    } catch (error) {

        document.getElementById("predictionTable").innerHTML =
            `<tr><td colspan="4">${error.message}</td></tr>`;

        console.error(error);

    }

}


function displayPredictions(data) {

    const table = document.getElementById("predictionTable");

    table.innerHTML = "";

    if (!data.length) {
        table.innerHTML =
            `<tr><td colspan="4">No prediction records found.</td></tr>`;
        return;
    }

    data.forEach(item => {

        const level = String(item.risk_level || "Unknown");
        const score = item.risk_score ?? "-";
        const reasons = Array.isArray(item.reasons)
            ? item.reasons.join(", ")
            : (item.reasons || "-");

        let cssClass = "risk-medium";

        if (level === "Low") cssClass = "risk-low";
        if (level === "High") cssClass = "risk-high";

        table.innerHTML += `

            <tr>

                <td>${item.Customer_ID || item.customer_id || "-"}</td>

                <td>${score}${score === "-" ? "" : "%"}</td>

                <td>
                    <span class="risk-label ${cssClass}">
                        ${level}
                    </span>
                </td>

                <td>${reasons}</td>

            </tr>

        `;

    });

}


function createPredictionChart(counts) {

    const ctx = document.getElementById("predictionChart");

    if (predictionChart) {
        predictionChart.destroy();
    }

    predictionChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: ["Low Risk", "Medium Risk", "High Risk"],

            datasets: [{

                data: [
                    counts.Low,
                    counts.Medium,
                    counts.High
                ],

                backgroundColor: [
                    "#30b77a",
                    "#f2b72f",
                    "#e94469"
                ],

                borderWidth: 0

            }]

        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "65%"
        }

    });

}


function displayRiskSummary(counts) {

    const total = counts.Low + counts.Medium + counts.High;

    document.getElementById("riskSummary").innerHTML = `

        <p>🟢 Low Risk: <strong>${counts.Low}</strong> customers</p>

        <p>🟡 Medium Risk: <strong>${counts.Medium}</strong> customers</p>

        <p>🔴 High Risk: <strong>${counts.High}</strong> customers</p>

        <p>👥 Total Analysed: <strong>${total}</strong> customers</p>

    `;

}


document.getElementById("searchRisk")
    .addEventListener("input", function () {

        const search = this.value.toLowerCase();

        const filtered = predictionRecords.filter(item => {

            const id = String(
                item.Customer_ID || item.customer_id || ""
            ).toLowerCase();

            return id.includes(search);

        });

        displayPredictions(filtered);

    });


loadPredictions();