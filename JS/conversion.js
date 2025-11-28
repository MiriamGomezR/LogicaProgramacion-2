
function convertirTemperatura(celsius) {
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    return {
        kelvin: parseFloat(kelvin.toFixed(2)),
        fahrenheit: parseFloat(fahrenheit.toFixed(2))
    };
}

function mostrarResultados(celsius, resultados) {
    const salidaDOM = document.getElementById('salidaResultado');
    
    salidaDOM.innerHTML = `
        <h3>Resultados para ${celsius}°C</h3>
        <p>Grados Kelvin (K): <strong>${resultados.kelvin}</strong></p>
        <p>Grados Fahrenheit (°F): <strong>${resultados.fahrenheit}</strong></p>
    `;

    console.log(`\n--- Prueba con Entrada: ${celsius}°C ---`);
    console.log(`Grados Kelvin (K): ${resultados.kelvin}`);
    console.log(`Grados Fahrenheit (°F): ${resultados.fahrenheit}`);
}

function iniciarConversion() {
    const inputElement = document.getElementById('celsiusInput');
    let entradaUsuario = inputElement.value;

    let celsius = Number(entradaUsuario);
    
    const salidaDOM = document.getElementById('salidaResultado');
    salidaDOM.classList.remove('error');
  
    if (Number.isNaN(celsius) || entradaUsuario.trim() === "") {
        const mensajeError = "Error: La entrada no es un valor numérico válido o está vacía. Por favor, ingresa solo números.";

        salidaDOM.innerHTML = mensajeError;
        salidaDOM.classList.add('error');

        console.error(mensajeError);

        return; 
    }
    
    const resultados = convertirTemperatura(celsius);
    mostrarResultados(celsius, resultados);
}
function pedirYValidarPorPrompt() {
    let celsius;
    let entradaValida = false;
    
    while (!entradaValida) {
        let entrada = prompt("Ingresa la temperatura en grados Celsius:");
        
        if (entrada === null) {
            console.log("Proceso de entrada cancelado por el usuario.");
            return; 
        }

        celsius = Number(entrada.trim());
        
        if (Number.isNaN(celsius) || entrada.trim() === "") {
            alert("Error: La entrada no es un valor numérico válido. Por favor, intenta de nuevo.");
        } else {
            entradaValida = true;
        }
    }
    
    const resultados = convertirTemperatura(celsius);

    mostrarResultados(celsius, resultados);
    document.getElementById('salidaResultado').innerHTML += `<p>Conversión realizada mediante <strong>prompt</strong>.</p>`;
}
