async function cargarDetalle() {
  const parametros = new URLSearchParams(window.location.search);
  const id = Number(parametros.get("id"));

  try {
    const respuesta = await fetch("Datos/destinos.json");
    const destinos = await respuesta.json();
    const destino = destinos.find((elemento) => elemento.id === id);

    if (!destino) {
      document.getElementById("detalle-nombre").textContent = "Destino no encontrado";
      document.getElementById("detalle-clima").textContent = "";
      return;
    }

    document.title = `${destino.nombre} | TurismoSV`;
    const imagen = document.getElementById("detalle-imagen");
    imagen.src = destino.imagen;
    imagen.alt = destino.nombre;
    imagen.onerror = () => { imagen.src = "Datos/img/destinos/surfcity.jpg"; };
    document.getElementById("detalle-region").textContent = destino.region;
    document.getElementById("detalle-nombre").textContent = destino.nombre;
    document.getElementById("detalle-lugar").textContent = `${destino.municipio} · ${destino.categoria}`;
    document.getElementById("detalle-descripcion").textContent = destino.descripcion;
    document.getElementById("detalle-horario").textContent = destino.horario;
    document.getElementById("detalle-llegar").textContent = destino.comoLlegar;
    document.getElementById("detalle-precio").textContent = destino.precioDesde === 0
      ? "Gratis"
      : `Desde $${destino.precioDesde} por persona`;

    const lista = document.getElementById("detalle-que-hacer");
    lista.innerHTML = "";
    for (const actividad of destino.queHacer) {
      lista.innerHTML += `<li>${actividad}</li>`;
    }
    mostrarClima(destino.lat, destino.lon);
  } catch (error) {
    console.error(error);
    document.getElementById("detalle-nombre").textContent = "No se pudo cargar el destino";
  }
}

async function mostrarClima(lat, lon) {
  const zona = document.getElementById("detalle-clima");
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`;
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    zona.textContent = `${datos.current.temperature_2m} °C · viento ${datos.current.wind_speed_10m} km/h`;
  } catch (error) {
    zona.textContent = "No se pudo cargar el clima.";
  }
}
