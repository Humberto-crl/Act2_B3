# Act2_B3
Implementa funciones para calcular IVA, subtotal y total. Organiza el código en módulos separados y documenta el uso de cada función.
# Actividad 2 - Cálculo de IVA, Subtotal y Total con TypeScript

## Descripción
Este proyecto fue desarrollado en TypeScript con el objetivo de calcular el subtotal, el IVA y el total de una compra dentro de una aplicación de ventas. El programa permite ingresar varios precios de productos y realiza automáticamente los cálculos correspondientes.

## Objetivos
* Calcular el subtotal de una compra.
* Calcular el IVA utilizando una tasa definida.
* Calcular el total a pagar.
* Organizar el código en módulos reutilizables.
* Documentar las funciones utilizadas.

## Estructura del Proyecto
```text
src/
│
├── calculo.ts
└── index.ts
```

### calculo.ts
Contiene las funciones encargadas de realizar los cálculos matemáticos.
### index.ts
Contiene la lógica principal del programa, solicita los datos al usuario y muestra los resultados.

## Funciones Implementadas
### calcularSubtotal(precios)
**Descripción:** Calcula el subtotal sumando todos los precios ingresados.
**Parámetros:**
* `precios: number[]` → Arreglo de precios.
**Retorna:**
* `number` → Subtotal de la compra.

### calcularIVA(subtotal, tasaIVA)
**Descripción:** Calcula el IVA a partir del subtotal.
**Parámetros:**
* `subtotal: number` → Subtotal de la compra.
* `tasaIVA: number` → Porcentaje de IVA expresado en decimal.
**Retorna:**
* `number` → Valor del IVA.

### calcularTotal(subtotal, iva)
**Descripción:** Calcula el total final de la compra.
**Parámetros:**
* `subtotal: number` → Subtotal calculado.
* `iva: number` → Valor del IVA.
**Retorna:**
* `number` → Total a pagar.

## Ejecución

## Ejemplo de Uso
¿Cuántos productos desea ingresar?: 3
Ingrese el precio del producto 1: 100
Ingrese el precio del producto 2: 250
Ingrese el precio del producto 3: 150

--- RESULTADOS ---
Subtotal: Q500.00
IVA: Q60.00
Total: Q560.00
```

## Conclusiones
Las funciones fueron separadas en módulos para mejorar la organización y reutilización del código. La documentación permite comprender fácilmente el propósito de cada función y los resultados obtenidos en las pruebas demuestran que los cálculos son correctos.

