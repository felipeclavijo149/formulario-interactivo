const nombre = document.querySelector("#nombre");
const boton = document.querySelector("#btnSaludar");
const resultado = document.querySelector("#resultado");

const saludar = (persona) => {
    return `¡Hola, ${persona}! Bienvenido al sistema.`;
};

const procesar = (callback) => {
    callback();
};

const esperar = (persona) => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (persona.trim() !== "") {
                resolve(saludar(persona));
            } else {
                reject("Por favor, ingrese su nombre.");
            }
        }, 2000);

    });
};

boton.addEventListener("click", () => {

    procesar(() => {
        resultado.textContent = "Procesando solicitud...";

        esperar(nombre.value)
            .then((mensaje) => {
                resultado.textContent = mensaje;
            })
            .catch((error) => {
                resultado.textContent = error;
            })
            .finally(() => {
                console.log("Proceso finalizado");
            });
    });

});

const limpiar = () => {
    nombre.value = "";
    resultado.textContent = "Aquí aparecerá el mensaje...";
};

const btnLimpiar = document.querySelector("#Limpiar");
btnLimpiar.addEventListener("click", limpiar);