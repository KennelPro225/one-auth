const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Permet de lire les données des formulaires
app.use(express.urlencoded({ extended: true }));

// Dossier public pour fichiers statiques
app.use(express.static(path.join(__dirname, "public")));


// 🔹 Route principale
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 🔹 Route login
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// 🔹 Route POST (formulaire)
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log("Email:", email);
  console.log("Password:", password);

  res.send("Connexion reçue !");
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});