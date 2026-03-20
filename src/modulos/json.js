import fs from "fs";

export function leerProductos(ruta) {
  try {
    const data = fs.readFileSync(ruta, "utf-8"); // lee el archivo
    const productos = JSON.parse(data); // convierte a objeto

    console.log("Productos:");
    productos.forEach(p => {
      console.log(`- ${p.nombre}: $${p.precio}`);
    });

  } catch (error) {
    console.log("Error al leer el archivo:", error.message);
  }
}