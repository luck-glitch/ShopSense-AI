async function loadRecommendations() {

    try {

        const response = await fetch("/api/recommendations");

        const data = await response.json();

        if (!response.ok || !Array.isArray(data)) {
            throw new Error(data.error || "Unable to load recommendations");
        }

        const container = document.getElementById("recommendationList");

        container.innerHTML = "";

        const icons = ["💳", "🚚", "❓", "🛒"];

        data.forEach((item, index) => {

            const issue = String(item.issue || "Customer Issue");
            const recommendation = String(
                item.recommendation || "Review this customer issue."
            );

            const card = document.createElement("div");
            card.className = "recommendation-card";

            const icon = document.createElement("div");
            icon.className = "icon";
            icon.textContent = icons[index % icons.length];

            const title = document.createElement("h3");
            title.textContent = issue;

            const description = document.createElement("p");
            description.textContent = recommendation;

            const button = document.createElement("button");
            button.textContent = "View Suggestion";

            button.addEventListener("click", function () {
                alert(issue + "\n\n" + recommendation);
            });

            card.append(icon, title, description, button);

            container.appendChild(card);

        });

        if (data.length === 0) {
            container.textContent = "No recommendations available.";
        }

    } catch (error) {

        document.getElementById("recommendationList").textContent =
            error.message;

        console.error(error);

    }

}

loadRecommendations();