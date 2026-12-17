async function loadFriction() {

    try {

        const response = await fetch("/api/frictions");
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Friction API failed");
        }

        if (!Array.isArray(data)) {
            throw new Error("Expected a list of friction results");
        }

        const results = data;

        function findCount(keyword) {

            const item = results.find(item =>
                String(item.type || "").toLowerCase()
                    .includes(keyword.toLowerCase())
            );

            return item ? Number(item.count || 0) : 0;

        }

        const payment = findCount("payment");
        const delivery = findCount("delivery");
        const confusion = findCount("confusion");
        const cart = findCount("cart");

        document.getElementById("paymentCount").textContent = payment;
        document.getElementById("deliveryCount").textContent = delivery;
        document.getElementById("confusionCount").textContent = confusion;
        document.getElementById("abandonmentCount").textContent = cart;

        const container = document.getElementById("frictionResults");

        container.innerHTML = "";

        const maximum = Math.max(
            1,
            ...results.map(item => Number(item.count || 0))
        );

        results.forEach(item => {

            const percentage = Math.round(
                Number(item.count || 0) / maximum * 100
            );

            container.innerHTML += `

                <div class="analysis-item">

                    <h4>
                        ${item.type}
                        <span style="float:right">${item.count} customers</span>
                    </h4>

                    <div class="analysis-track">

                        <div class="analysis-fill"
                             style="width:${percentage}%">
                        </div>

                    </div>

                </div>

            `;

        });

    } catch (error) {

        document.getElementById("frictionResults").textContent =
            error.message;

        console.error(error);

    }

}

loadFriction();