document.addEventListener("DOMContentLoaded", function () {

    let analyticsData = null;
    let riskChart = null;
    let analyticsChart = null;


    // LOAD ANALYTICS
    async function loadAnalytics() {

        try {

            const response = await fetch("/api/analytics");

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Analytics unavailable");
            }

            analyticsData = data;

            document.getElementById("totalCustomers").textContent =
                data.total_customers;

            document.getElementById("abandonment").textContent =
                data.cart_abandonment_rate + "%";

            document.getElementById("conversion").textContent =
                data.conversion_rate + "%";

            const funnel = data.funnel;

            document.getElementById("viewsValue").textContent =
                funnel["Product Views"];

            document.getElementById("cartValue").textContent =
                funnel["Cart Added"];

            document.getElementById("checkoutValue").textContent =
                funnel["Checkout Started"];

            document.getElementById("purchaseValue").textContent =
                funnel["Purchases"];

            document.getElementById("funnelConversion").textContent =
                data.conversion_rate + "%";

            createAnalyticsChart(data);

        } catch (error) {

            console.error("Analytics error:", error);

        }

    }


    // ANALYTICS CHART
    function createAnalyticsChart(data) {

        const ctx = document.getElementById("analyticsChart");

        if (analyticsChart) {
            analyticsChart.destroy();
        }

        analyticsChart = new Chart(ctx, {

            type: "line",

            data: {

                labels: [
                    "Product Views",
                    "Cart Added",
                    "Checkout",
                    "Purchases"
                ],

                datasets: [

                    {
                        label: "Customer Journey",
                        data: [
                            data.funnel["Product Views"],
                            data.funnel["Cart Added"],
                            data.funnel["Checkout Started"],
                            data.funnel["Purchases"]
                        ],

                        borderColor: "#3189e8",
                        backgroundColor: "rgba(49,137,232,0.12)",
                        fill: true,
                        tension: 0.4,
                        borderWidth: 3
                    }

                ]

            },

            options: {

                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: true
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true
                    }
                }

            }

        });

    }


    // LOAD FRICTION
    async function loadFrictions() {

        try {

            const response = await fetch("/api/frictions");

            const issues = await response.json();

            if (!response.ok) {
                throw new Error("Could not load friction data");
            }

            const container = document.getElementById("frictionList");

            container.innerHTML = "";

            const colors = [
                "payment-fill",
                "delivery-fill",
                "confusion-fill",
                "cart-fill"
            ];

            const total = issues.reduce(
                (sum, item) => sum + item.count,
                0
            );

            issues.forEach((item, index) => {

                const percentage = total
                    ? Math.round(item.count / total * 100)
                    : 0;

                container.innerHTML += `

                    <div class="friction-item">

                        <div class="friction-info">

                            <span>${item.type}</span>

                            <strong>${item.count} (${percentage}%)</strong>

                        </div>

                        <div class="progress-track">

                            <div class="progress-fill ${colors[index % colors.length]}"
                                 style="width:${percentage}%">
                            </div>

                        </div>

                    </div>

                `;

            });

        } catch (error) {

            console.error("Friction error:", error);

        }

    }


    // LOAD RISK PREDICTION
    async function loadRisk() {

        try {

            const response = await fetch("/api/predictions");

            const predictions = await response.json();

            if (!response.ok) {
                throw new Error("Could not load risk data");
            }

            const counts = {
                Low: 0,
                Medium: 0,
                High: 0
            };

            predictions.forEach(item => {

                if (counts[item.risk_level] !== undefined) {
                    counts[item.risk_level]++;
                }

            });

            document.getElementById("highRisk").textContent =
                counts.High;

            document.getElementById("lowRisk").textContent =
                counts.Low;

            document.getElementById("mediumRisk").textContent =
                counts.Medium;

            document.getElementById("highRiskLegend").textContent =
                counts.High;

            document.getElementById("riskWarning").textContent =
                counts.High + " customers are at high risk of dropping off.";

            const ctx = document.getElementById("riskChart");

            if (riskChart) {
                riskChart.destroy();
            }

            riskChart = new Chart(ctx, {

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
                            "#37b978",
                            "#f4b52d",
                            "#e83c63"
                        ],

                        borderWidth: 0

                    }]

                },

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    cutout: "68%",

                    plugins: {
                        legend: {
                            display: false
                        }
                    }

                }

            });

        } catch (error) {

            console.error("Risk error:", error);

        }

    }


    // LOAD RECOVERY RECOMMENDATIONS
    async function loadRecovery() {

        try {

            const response = await fetch("/api/recommendations");

            const recommendations = await response.json();

            if (!response.ok) {
                throw new Error("Could not load recommendations");
            }

            const container = document.getElementById("recoveryList");

            container.innerHTML = "";

            const icons = ["🔄", "🚚", "💡", "🛒"];

            recommendations.slice(0, 3).forEach((item, index) => {

                container.innerHTML += `

                    <div class="recovery-card">

                        <div class="recovery-icon">
                            ${icons[index]}
                        </div>

                        <h4>${item.issue}</h4>

                        <p>${item.recommendation}</p>

                        <button type="button"
                                onclick="alert('Suggestion: ${item.recommendation.replace(/'/g, "\\'")}')">
                            View Suggestion
                        </button>

                    </div>

                `;

            });

        } catch (error) {

            console.error("Recovery error:", error);

        }

    }


    // AI ASSISTANT
    const chatForm = document.getElementById("chatForm");

    chatForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const input = document.getElementById("chatQuestion");

        const question = input.value.trim();

        if (!question) return;

        const messages = document.getElementById("chatMessages");

        messages.innerHTML += `
            <div class="user-message">${escapeHTML(question)}</div>
        `;

        input.value = "";

        const loading = document.createElement("div");
        loading.className = "bot-message";
        loading.textContent = "Thinking...";
        messages.appendChild(loading);

        messages.scrollTop = messages.scrollHeight;

        try {

            const response = await fetch("/api/assistant", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: question
                })

            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Assistant unavailable");
            }

            loading.textContent = data.answer;

        } catch (error) {

            loading.textContent = "Unable to connect to the assistant.";

        }

        messages.scrollTop = messages.scrollHeight;

    });


    function escapeHTML(value) {

        const div = document.createElement("div");
        div.textContent = value;

        return div.innerHTML;

    }


    // SEARCH CUSTOMERS
    const searchInput = document.getElementById("customerSearch");

    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase();

        document.querySelectorAll(".sidebar-menu a").forEach(link => {

            link.style.opacity = value ? "0.6" : "1";

        });

    });


    // INITIALIZE DASHBOARD
    loadAnalytics();
    loadFrictions();
    loadRisk();
    loadRecovery();

});