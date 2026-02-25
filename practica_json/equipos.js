// 1. Cadena JSON con equipos de la Liga MX
const ligaMX_JSON = `[
    {
        "nombre": "Club América", 
        "titulos": 16,
        "estadio": "Azteca", 
        "color": "#f2e411"
    },
    {
        "nombre": "Chivas",
        "titulos": 12,
        "estadio": "Akron", 
        "color": "#e21b22"
    },
    {
        "nombre": "Cruz Azul",
        "titulos": 9, 
        "estadio": "Ciudad de los Deportes",
        "color": "#00519e"
    }, 
    {
        "nombre": "Tigres UANL",
        "titulos": 8, 
        "estadio": "Universitario", 
        "color": "#005da4"
    },
    {
        "nombre": "Pumas",
        "titulos": 7, 
        "estadio": "Olímpico Universitario",
        "color": "#8e9e0079"
    } 
]`;

try {
    // 2. Convertir la cadena de texto a un Objeto (Array) de JavaScript
    const equipos = JSON.parse(ligaMX_JSON);

    const contenedor = document.getElementById('contenedor-liga');
    contenedor.innerHTML = "";

    // 3. Recorrer los datos y presentarlos
    equipos.forEach(equipo => {
        contenedor.innerHTML += `
            <div class="tarjeta-equipo" style="border-left: 10px solid ${equipo.color}">
                <h3>${equipo.nombre}</h3>
                <p><strong>Estadio:</strong> ${equipo.estadio}</p>
                <p><strong>Títulos:</strong> ${equipo.titulos}</p>
            </div>
        `;
    });

    console.log("Datos de la Liga MX cargados correctamente:", equipos);

} catch (error) {
    console.error("Error detectado:", error.message);
    document.getElementById('contenedor-liga').innerHTML = "Error al procesar los equipos.";
}