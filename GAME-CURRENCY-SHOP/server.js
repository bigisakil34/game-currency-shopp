const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");

dotenv.config();

require("./config/database");

const gameRoutes = require("./routes/gameRoutes");

const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/games", gameRoutes);

app.use("/api/products", productRoutes);
app.get("/test", (req, res) => {
    res.send("TEST OK");
});

app.use("/api/orders", orderRoutes);

app.use("/api/admin", adminRoutes);

console.log("✅ gameRoutes loaded");

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "Server is running"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server started http://localhost:${PORT}`);
});