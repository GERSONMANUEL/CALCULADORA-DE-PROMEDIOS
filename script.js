// Generar 8 campos de entrada automáticamente
window.onload = function () {
    const campos = document.getElementById("camposNotas");
    for (let i = 1; i <= 8; i++) {
        const input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.max = "100";
        input.placeholder = `Nota ${i}`;
        input.className = "nota";
        campos.appendChild(input);
    }
};

// Calcular el promedio de las notas ingresadas
function calcularPromedio() {
    const notas = document.querySelectorAll(".nota");
    let suma = 0;
    let cantidad = 0;

    notas.forEach(nota => {
        const valor = parseFloat(nota.value);
        if (!isNaN(valor)) {
            suma += valor;
            cantidad++;
        }
    });

    const resultado = document.getElementById("resultado");

    if (cantidad < 8) {
        resultado.textContent = "Por favor, ingresa las 8 notas.";
        resultado.style.color = "red";
        return;
    }

    const promedio = suma / cantidad;
    resultado.textContent = `El promedio es: ${promedio.toFixed(2)}`;
    resultado.style.color = "green";
}

// Limpiar todos los campos
function limpiarCampos() {
    const notas = document.querySelectorAll(".nota");
    notas.forEach(nota => nota.value = "");

    const resultado = document.getElementById("resultado");
    resultado.textContent = "";
}
