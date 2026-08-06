const db = require("../config/database");

const getProducts = (req, res) => {

    const { gameId } = req.params;

    db.all(
        `
        SELECT *
        FROM products
        WHERE game_id = ?
        ORDER BY price
        `,
        [gameId],
        (err, rows) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            res.json({
                success: true,
                products: rows
            });

        }
    );

};

module.exports = {
    getProducts
};