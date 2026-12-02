
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "battle_royale_project")));

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Game server running at http://localhost:${PORT}`);
});
