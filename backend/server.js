const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Route de test
app.get("/", (req, res) => {
    res.json({
        message: "API Pour l'Amour du Christ fonctionne"
    });
});

app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});