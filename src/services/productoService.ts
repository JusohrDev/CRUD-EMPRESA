import fs from "fs";
import path from "path";
import { Producto } from "../models/Producto";

const RUTA_DATA = path.join(__dirname, "../data/productos.json");

function leerProductos(): Producto[] {
    if (!fs.existsSync(RUTA_DATA)) return [];
    const contenido = fs.readFileSync(RUTA_DATA, "utf-8");
    return contenido ? JSON.parse(contenido) : [];
}

function guardarProductos(productos: Producto[]): void {
    fs.writeFileSync(RUTA_DATA, JSON.stringify(productos, null, 2));
}

export function crearProducto(data: Omit<Producto, "id">): Producto {
    const productos = leerProductos();
    const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
    const nuevo: Producto = { id: nuevoId, ...data };
    productos.push(nuevo);
    guardarProductos(productos);
    return nuevo;
}

export function obtenerProductos(): Producto[] {
    return leerProductos();
}

export function obtenerProductoPorId(id: number): Producto | undefined {
    return leerProductos().find(p => p.id === id);
}

export function actualizarProducto(id: number, data: Partial<Omit<Producto, "id">>): boolean {
    const productos = leerProductos();
    const producto = productos.find(p => p.id === id);
    if (!producto) return false;
    Object.assign(producto, data);
    guardarProductos(productos);
    return true;
}

export function eliminarProducto(id: number): boolean {
    const productos = leerProductos();
    const productosFiltrados = productos.filter(p => p.id !== id);
    if (productosFiltrados.length === productos.length) return false;
    guardarProductos(productosFiltrados);
    return true;
}