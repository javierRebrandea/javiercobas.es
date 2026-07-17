// Función asíncrona que carga un fragmento HTML desde una plantilla y lo inserta en un contenedor de la página.
async function loadTemplate(targetId, templateFile) {
    // Busca en el DOM el elemento que tiene el id indicado.
    const target = document.getElementById(targetId);

    // Si no existe ese contenedor, sale de la función para no producir errores.
    if (!target) {
        return;
    }

    try {
        // Construye la ruta completa a la plantilla usando la ubicación actual de la página.
        const response = await fetch(new URL(`../Plantillas/${templateFile}`, window.location.href));

        // Si la respuesta HTTP no fue correcta, lanza un error.
        if (!response.ok) {
            throw new Error(`No se pudo cargar ${templateFile}`);
        }

        // Lee el contenido HTML de la plantilla como texto.
        const html = await response.text();

        // Inserta ese HTML dentro del contenedor encontrado en la página.
        target.innerHTML = html;
    } catch (error) {
        // Si algo falla, muestra el error en la consola.
        console.error(error);

        // Muestra un mensaje simple en la página para indicar que no se pudo cargar el contenido.
        target.innerHTML = '<p>No se pudo cargar el contenido.</p>';
    }
}

// Carga el header desde el archivo header.html dentro del contenedor con id "header".
loadTemplate('header', 'header.html');

// Carga el footer desde el archivo footer.html dentro del contenedor con id "footer".
loadTemplate('footer', 'footer.html');

