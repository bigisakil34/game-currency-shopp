const db = require("../config/database");

const getGames = (req, res) => {

    db.all("SELECT * FROM games", [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: err.message
            });

        }

        res.json({
            success: true,
            games: rows
        });

    });

};

module.exports = {
    getGames
};