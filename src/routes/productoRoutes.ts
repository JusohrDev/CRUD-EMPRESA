import { Router } from "express";
import * as productoController from "../controllers/productoController";

const router = Router();

router.post("/", productoController.crear);
router.get("/", productoController.obtenerTodos);
router.get("/:id", productoController.obtenerUno);
router.put("/:id", productoController.actualizar);
router.delete("/:id", productoController.eliminar);

export default router;