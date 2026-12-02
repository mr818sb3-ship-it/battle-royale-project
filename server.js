
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get("/health", (req, res) => {
    res.json({ status: "OK", game: "Battle Royale" });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Game server running on port ${PORT}`);
});
