const listaDestinos = document.getElementById("lista-destinos");
const listaDestacados = document.getElementById("lista-destacados");

function crearTarjeta(destino) {
  return `
    <article class="tarjeta-destino">
      <img src="${destino.imagen}" alt="${destino.nombre}" onerror="this.src='Datos/img/destinos/surfcity.jpg'">
      <div class="tarjeta-cuerpo">
        <span class="etiqueta">${destino.region}</span>
        <h3>${destino.nombre}</h3>
        <p>${destino.municipio} · ${destino.categoria}</p>
        <a class="boton" href="destino.html?id=${destino.id}">Ver detalles</a>
      </div>
    </article>`;
}

async function cargarDestinos() {
  try {
    const respuesta = await fetch("Datos/destinos.json");
    const destinos = await respuesta.json();
    const consulta = new URLSearchParams(window.location.search).get("q");
    const texto = consulta ? consulta.toLowerCase().trim() : "";
    const filtrados = texto
      ? destinos.filter((destino) =>
          `${destino.nombre} ${destino.region} ${destino.categoria}`.toLowerCase().includes(texto)
        )
      : destinos;

    if (listaDestinos) {
      let html = "";
      for (const destino of filtrados) {
        html += crearTarjeta(destino);
      }
      listaDestinos.innerHTML = html || "<p>No encontramos destinos con esa búsqueda.</p>";
    }

    if (listaDestacados) {
      const destacados = destinos.filter((destino) => destino.destacado);
      let html = "";
      for (const destino of destacados) {
        html += crearTarjeta(destino);
      }
      listaDestacados.innerHTML = html;
    }
  } catch (error) {
    console.error(error);
    if (listaDestinos) listaDestinos.textContent = "No se pudieron cargar los destinos.";
    if (listaDestacados) listaDestacados.textContent = "No se pudieron cargar los destinos.";
  }
}

cargarDestinos();
