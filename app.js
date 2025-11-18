import express from "express";
import cors from "cors";
import usuarioRoutes from "./Routes/UsuarioRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/usuarios", usuarioRoutes);

export default app;
