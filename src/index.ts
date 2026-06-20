import PromptSync from "prompt-sync";
const prompt = PromptSync();

import { calcularSubtotal  } from "./calculo.js";
import { calcularIVA } from "./calculo.js";
import { calcularTotal } from "./calculo.js";

const cantidad = Number(prompt("¿Cuántos productos desea ingresar?: "));

const precios: number[] = [];

for (let i = 0; i < cantidad; i++) {
    const precio = Number(prompt(`Ingrese el precio del producto ${i + 1}: `));
    precios.push(precio);
}

const subtotal = calcularSubtotal(precios);
const iva = calcularIVA(subtotal, 0.12);
const total = calcularTotal(subtotal, iva);

console.log("\n--- RESULTADOS ---");
console.log(`Subtotal: Q${subtotal.toFixed(2)}`);
console.log(`IVA: Q${iva.toFixed(2)}`);
console.log(`Total: Q${total.toFixed(2)}`);
