import { Router } from "express";
import * as controlador from "../controllers/auth.controller.js";

const router = Router();

router.use((req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
});

router.post("/registro", controlador.registrar);
router.post("/login", controlador.login);
router.get("/sesion", controlador.sesion);
router.post("/logout", controlador.logout);

export default router;