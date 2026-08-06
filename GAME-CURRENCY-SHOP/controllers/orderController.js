const db = require("../config/database");

const { sendTelegramMessage } = require("../services/telegramService");

const createOrder = (req, res) => {

    const {
        game,
        product,
        quantity,
        player_id,
        customer_name,
        telegram
    } = req.body;

    if (
        !game ||
        !product ||
        !quantity ||
        !player_id ||
        !customer_name
    ) {

        return res.status(400).json({
            success: false,
            message: "Заполните все обязательные поля."
        });

    }

    db.run(
        `
        INSERT INTO orders
        (game, product, quantity, player_id, customer_name, telegram)
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [
            game,
            product,
            quantity,
            player_id,
            customer_name,
            telegram || ""
        ],
        async function (err)  {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            await sendTelegramMessage({
    game,
    product,
    quantity,
    player_id,
    customer_name,
    telegram
});

            res.json({
                success: true,
                orderId: this.lastID,
                message: "Заказ успешно создан."
            });

        }
    );

};

module.exports = {
    createOrder
};