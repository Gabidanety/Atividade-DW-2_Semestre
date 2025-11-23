const express = require("express");
const cors = require("cors");

const connectDB = require("./src/config/db");

// Rotas
const autorRoutes = require("./src/routes/autorRoutes");
const livroRoutes = require("./src/routes/livroRoutes");
const dvdRoutes = require("./src/routes/dvdRoutes");
const cdRoutes = require("./src/routes/cdRoutes");
const authRoutes = require("./src/routes/authRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// Rotas
app.use("/api/autores", autorRoutes);
app.use("/api/livros", livroRoutes);
app.use("/api/dvds", dvdRoutes);
app.use("/api/cds", cdRoutes);
app.use("/api/auth", authRoutes);

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
