const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(
    path.join(__dirname, "../database/database.db")
);

db.serialize(() => {

    createTables();
    seedGames();
    seedProducts();

});

function createTables() {

    db.run(`
        CREATE TABLE IF NOT EXISTS games (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            currency TEXT NOT NULL,
            image TEXT NOT NULL
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            game_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            FOREIGN KEY (game_id) REFERENCES games(id)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            game TEXT NOT NULL,
            product TEXT NOT NULL,
            quantity INTEGER NOT NULL,
            player_id TEXT NOT NULL,
            customer_name TEXT NOT NULL,
            telegram TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

}

function seedGames() {

    db.get("SELECT COUNT(*) AS count FROM games", (err, row) => {

        if (err) return console.error(err.message);

        if (row.count > 0) return;

        const stmt = db.prepare(`
            INSERT INTO games (name, currency, image)
            VALUES (?, ?, ?)
        `);

        stmt.run(
            "Standoff 2",
            "Gold",
            "/images/standoff2.jpg"
        );

        stmt.run(
            "PUBG Mobile",
            "UC",
            "/images/pubg.jpg"
        );

        stmt.run(
            "Free Fire",
            "Diamonds",
            "/images/freefire.jpg"
        );

        stmt.run(
            "Brawl Stars",
            "Gems",
            "/images/brawlstars.jpg"
        );

        stmt.run(
            "Mobile Legends",
            "Diamonds",
            "/images/mobilelegends.jpg"
        );

        stmt.run(
            "Valorant",
            "VP",
            "/images/valorant.jpg"
        );

        stmt.finalize();

        console.log("✅ Games seeded");

    });

}

function seedProducts() {

    db.get("SELECT COUNT(*) AS count FROM products", (err, row) => {

        if (err) return console.error(err.message);

        if (row.count > 0) return;

        const stmt = db.prepare(`
            INSERT INTO products (game_id, name, price)
            VALUES (?, ?, ?)
        `);

        // ---------- Standoff 2 ----------

        stmt.run(1, "100 Gold", 0.99);
        stmt.run(1, "500 Gold", 4.49);
        stmt.run(1, "1000 Gold", 8.99);
        stmt.run(1, "3000 Gold", 24.99);

        // ---------- PUBG ----------

        stmt.run(2, "60 UC", 0.99);
        stmt.run(2, "325 UC", 4.49);
        stmt.run(2, "660 UC", 8.99);
        stmt.run(2, "1800 UC", 21.99);
        stmt.run(2, "3850 UC", 44.99);

        // ---------- Free Fire ----------

        stmt.run(3, "100 Diamonds", 0.99);
        stmt.run(3, "310 Diamonds", 2.99);
        stmt.run(3, "520 Diamonds", 4.99);
        stmt.run(3, "1060 Diamonds", 9.49);

        // ---------- Brawl Stars ----------

        stmt.run(4, "30 Gems", 1.49);
        stmt.run(4, "80 Gems", 3.99);
        stmt.run(4, "170 Gems", 7.99);
        stmt.run(4, "360 Gems", 15.99);

        // ---------- Mobile Legends ----------

        stmt.run(5, "86 Diamonds", 1.99);
        stmt.run(5, "172 Diamonds", 3.99);
        stmt.run(5, "257 Diamonds", 5.99);
        stmt.run(5, "706 Diamonds", 14.99);

        // ---------- Valorant ----------

        stmt.run(6, "475 VP", 4.99);
        stmt.run(6, "1000 VP", 9.99);
        stmt.run(6, "2050 VP", 19.99);
        stmt.run(6, "3650 VP", 34.99);

        stmt.finalize();

        console.log("✅ Products seeded");

    });

}

module.exports = db;