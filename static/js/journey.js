let journeyRecords = [];

async function loadJourneys() {

    try {

        const response = await fetch("/api/journeys");
        const data = await response.json();

        if (!response.ok || !Array.isArray(data)) {
            throw new Error(data.error || "Unable to load journeys");
        }

        journeyRecords = data;

        document.getElementById("totalCustomers").textContent =
            data.length;

        const views = data.reduce(
            (sum, item) => sum + Number(item.Product_Views || 0), 0
        );

        const carts = data.filter(
            item => item.Cart_Added === "Yes"
        ).length;

        const purchases = data.filter(
            item => item.Purchase_Completed === "Yes"
        ).length;

        document.getElementById("productViews").textContent = views;

        document.getElementById("cartAdditions").textContent = carts;

        document.getElementById("purchases").textContent = purchases;

        displayJourneys(data);

    } catch (error) {

        document.getElementById("journeyTable").innerHTML =
            `<tr><td colspan="8">${error.message}</td></tr>`;

        console.error(error);

    }

}


function displayJourneys(data) {

    const table = document.getElementById("journeyTable");

    table.innerHTML = "";

    if (data.length === 0) {
        table.innerHTML =
            `<tr><td colspan="8">No customers found.</td></tr>`;
        return;
    }

    data.forEach(customer => {

        table.innerHTML += `

            <tr>

                <td>${customer.Customer_ID ?? "-"}</td>

                <td>${customer.Product_Views ?? 0}</td>

                <td>${customer.Cart_Added ?? "-"}</td>

                <td>${customer.Checkout_Started ?? "-"}</td>

                <td>${customer.Payment_Status ?? "-"}</td>

                <td>${customer.Delivery_Concern ?? "-"}</td>

                <td>${customer.Customer_Feedback ?? "-"}</td>

                <td>${customer.Purchase_Completed ?? "-"}</td>

            </tr>

        `;

    });

}


document.getElementById("searchJourney")
    .addEventListener("input", function () {

        const search = this.value.toLowerCase();

        const filtered = journeyRecords.filter(customer =>
            String(customer.Customer_ID || "")
                .toLowerCase()
                .includes(search)
        );

        displayJourneys(filtered);

    });


loadJourneys();