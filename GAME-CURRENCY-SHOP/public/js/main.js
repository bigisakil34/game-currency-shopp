document.addEventListener("DOMContentLoaded", async () => {

    const games = await getGames();

    renderGames(games);

    const modal = document.getElementById("orderModal");
    const closeModal = document.getElementById("closeModal");
    const productSelect = document.getElementById("product");
    const productPrice = document.getElementById("productPrice");

    document.addEventListener("click", async (event) => {

        if (!event.target.classList.contains("buy-btn")) return;

        const card = event.target.closest(".game-card");

        const gameName = card.querySelector("h3").textContent;

        document.getElementById("modalGame").textContent = gameName;
        document.getElementById("game").value = gameName;

        const game = games.find(g => g.name === gameName);

        if (!game) return;

        const products = await getProducts(game.id);

        productSelect.innerHTML = `
            <option value="">
                Выберите товар
            </option>
        `;

        productPrice.textContent = "$0.00";

        products.forEach(product => {

            const option = document.createElement("option");

            option.value = product.name;
            option.textContent = product.name;
            option.dataset.price = product.price;

            productSelect.appendChild(option);

        });

        modal.classList.add("active");

    });

    productSelect.addEventListener("change", () => {

        const option = productSelect.options[productSelect.selectedIndex];

        if (!option.dataset.price) {

            productPrice.textContent = "$0.00";
            return;

        }

        productPrice.textContent = `$${option.dataset.price}`;

    });

    closeModal.addEventListener("click", () => {

        modal.classList.remove("active");

    });

    modal.addEventListener("click", (event) => {

        if (event.target === modal) {

            modal.classList.remove("active");

        }

    });

});