async function loadOrders() {

    try {

        const response = await fetch("/api/admin/orders");

        const data = await response.json();

        const tbody = document.querySelector("#ordersTable tbody");

        tbody.innerHTML = "";

        data.orders.forEach(order => {

            tbody.innerHTML += `
                <tr>

                    <td>${order.id}</td>

                    <td>${order.game}</td>

                    <td>${order.product}</td>

                    <td>${order.player_id}</td>

                    <td>${order.customer_name}</td>

                    <td>${order.telegram || "-"}</td>

                    <td>${order.created_at}</td>

                </tr>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}

loadOrders();