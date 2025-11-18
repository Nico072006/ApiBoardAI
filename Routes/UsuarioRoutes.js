import { Router } from "express";
import { crearUsuario, getUsuarios } from "../Controllers/usuarioController.js";

const router = Router();

router.get("/", getUsuarios); // opcional
router.post("/", crearUsuario);

export default router;
