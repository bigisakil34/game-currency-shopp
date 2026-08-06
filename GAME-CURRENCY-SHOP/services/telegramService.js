const axios = require("axios");

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

async function sendTelegramMessage(order) {

    const text = `
🛒 Новый заказ

🎮 Игра: ${order.game}

📦 Товар: ${order.product}

🔢 Количество: ${order.quantity}

🆔 Игровой ID: ${order.player_id}

👤 Клиент: ${order.customer_name}

📱 Telegram: ${order.telegram}
`;

    try {

        await axios.post(
            `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
            {
                chat_id: CHAT_ID,
                text
            }
        );

    } catch (error) {

        console.error("Telegram Error:", error.response?.data || error.message);

    }

}

module.exports = {
    sendTelegramMessage
};