import PromptSync from "prompt-sync";
const prompt = PromptSync();


/*  Calcula el subtotal sumando todos los precios recibidos.  
 */ 
export function calcularSubtotal(precios: number[]): number { 
    return precios.reduce((total, precio) => total + precio, 0); 
} 

/* Calcula el IVA a partir del subtotal. 
 */ 
export function calcularIVA(subtotal: number, tasaIVA: number): number { 
    return subtotal * tasaIVA; 
} 

/*Calcula el total final de la compra. 
 */ 
export function calcularTotal(subtotal: number, iva: number): number { 
    return subtotal + iva; }