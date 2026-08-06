const cardNumber = document.getElementById("cardNumber");
const copyButton = document.getElementById("copyCard");
const paidButton = document.getElementById("paidButton");

// Загружаем информацию о заказе
const game = localStorage.getItem("game");
const product = localStorage.getItem("product");
const price = localStorage.getItem("price");

if (game) {
    document.getElementById("gameName").textContent = game;
}

if (product) {
    document.getElementById("productName").textContent = product;
}

if (price) {
    document.getElementById("price").textContent = `$${price}`;
}

// Копирование карты
copyButton.addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText(cardNumber.textContent);

        copyButton.textContent = "Скопировано!";

        setTimeout(() => {

            copyButton.textContent = "Копировать";

        }, 2000);

    } catch {

        alert("Не удалось скопировать.");

    }

});

// Кнопка "Я оплатил"
paidButton.addEventListener("click", () => {

    alert("Спасибо! Мы проверим оплату и свяжемся с вами.");

    window.location.href = "/";

});