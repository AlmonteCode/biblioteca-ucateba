
// Cargar los libros del archivo XML

async function cargarCatalogo() {

    const contenedor = document.getElementById("lista-libros");

    try {

        // Obtener los datos de los libros
        const respuestaXML = await fetch("xml/datos.xml");

        if (!respuestaXML.ok) {
            throw new Error("No se pudo cargar el archivo XML.");
        }

        const textoXML = await respuestaXML.text();

        const parser = new DOMParser();

        const documentoXML = parser.parseFromString(
            textoXML,
            "application/xml"
        );

        // Comprobar si el XML tiene errores
       const errorXML = documentoXML.querySelector("parsererror");

        if (errorXML) {
            console.error("Error encontrado en XML:", errorXML.textContent);
            throw new Error(errorXML.textContent);
        }

        // Obtener la hoja de transformación
        const respuestaXSL = await fetch("xslt/catalogo.xsl");

        if (!respuestaXSL.ok) {
            throw new Error("No se pudo cargar el archivo XSLT.");
        }

        const textoXSL = await respuestaXSL.text();

        const documentoXSL = parser.parseFromString(
            textoXSL,
            "application/xml"
        );

        const errorXSL = documentoXSL.querySelector("parsererror");

        if (errorXSL) {
            console.error("Error encontrado en XSLT:", errorXSL.textContent);
            throw new Error(errorXSL.textContent);
        }

        // Aplicar la transformación
        const transformador = new XSLTProcessor();

        transformador.importStylesheet(documentoXSL);

        const resultado = transformador.transformToFragment(
            documentoXML,
            document
        );

        // Mostrar los libros en la página
        contenedor.replaceChildren(resultado);

    } catch (error) {
        contenedor.textContent = "No fue posible cargar el catálogo. " + error.message;
        console.error(error);
    }
}

// Ejecutar cuando se cargue la página
document.addEventListener("DOMContentLoaded", cargarCatalogo);
