const inventario = [
    { "id": 1, "producto": "Laptop", "precio": 15000, "stock": 3 },
    { "id": 2, "producto": "Mouse", "precio": 300, "stock": 10 }
];

inventario.forEach(p => console.log(p.producto));

const total = inventario.reduce((acc, p) => acc + (p.precio * p.stock), 0);
console.log(`Total inventario: ${total}`);