import { Request, Response } from "express";
import * as productoService from "../services/productoService";

function validarProducto(data: any): string | null {
    if (!data.nombre || typeof data.nombre !== "string") return "El nombre es obligatorio";
    if (typeof data.precio !== "number" || data.precio < 0) return "El precio no puede ser negativo";
    if (typeof data.stock !== "number" || data.stock < 0 || !Number.isInteger(data.stock)) return "El stock no puede ser negativo";
    if (!data.categoria || typeof data.categoria !== "string") return "La categoría es obligatoria";
    return null; 
}

export function crear(req: Request, res: Response) {
    const error = validarProducto(req.body);
    if (error) return res.status(400).json({ error });
    const producto = productoService.crearProducto(req.body);
    res.status(201).json(producto);
}

export function obtenerTodos(req: Request, res: Response) {
    res.json(productoService.obtenerProductos());
}

export function obtenerUno(req: Request, res: Response) {
    const producto = productoService.obtenerProductoPorId(Number(req.params.id));
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
}

export function actualizar(req: Request, res: Response) {
    const actualizado = productoService.actualizarProducto(Number(req.params.id), req.body);
    if (!actualizado) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ mensaje: "Producto actualizado" });
}

export function eliminar(req: Request, res: Response) {
    const eliminado = productoService.eliminarProducto(Number(req.params.id));
    if (!eliminado) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ mensaje: "Producto eliminado" });
}