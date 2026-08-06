const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const order = {

        game: document.getElementById("game").value,

        product: document.getElementById("product").value,

        quantity: 1,

        player_id: document.getElementById("playerId").value,

        customer_name: document.getElementById("customerName").value,

        telegram: document.getElementById("telegram").value

    };

    const response = await fetch("/api/orders", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(order)

    });

    const data = await response.json();

    if (data.success) {

    const selected =
        document.getElementById("product");

    const option =
        selected.options[selected.selectedIndex];

    localStorage.setItem(
        "game",
        document.getElementById("game").value
    );

    localStorage.setItem(
        "product",
        selected.value
    );

    localStorage.setItem(
        "price",
        option.dataset.price
    );

    window.location.href = "/payment.html";

}

});