const URL_API =
  "https://6b1c105f11ecea21e8b7db62.mockapi.io/api/v1/viajes";

let idEditando = null;

async function cargarViajes() {
  const lista = document.getElementById("lista-viajes");
  const mensaje = document.getElementById("mensaje-lista");
  const totalPersonas = document.getElementById("total-personas");
  mensaje.textContent = "Cargando viajes...";

  try {
    const respuesta = await fetch(URL_API);
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const viajes = await respuesta.json();
    lista.innerHTML = "";
    const total = viajes.reduce((suma, viaje) => suma + Number(viaje.personas || 0), 0);

    for (const viaje of viajes) {
      lista.innerHTML += `
        <article class="tarjeta-viaje">
          <h3>${viaje.region}</h3>
          <p><strong>${viaje.nombre}</strong> · ${viaje.correo}</p>
          <p>Llegada: ${viaje.llegada} · ${viaje.personas} persona(s)</p>
          <p>${viaje.comentarios || "Sin comentarios"}</p>
          <div class="botones-viaje">
            <button type="button" class="boton" onclick="editarViaje('${viaje.id}')">Editar</button>
            <button type="button" class="boton boton-claro" onclick="eliminarViaje('${viaje.id}')">Eliminar</button>
          </div>
        </article>`;
    }

    mensaje.textContent = viajes.length === 0
      ? "Aún no tienes viajes guardados."
      : `Tienes ${viajes.length} viaje(s) guardado(s).`;
    totalPersonas.textContent = `Total de personas en tus viajes: ${total}`;
  } catch (error) {
    console.error(error);
    mensaje.textContent = "No se pudieron cargar los viajes. Revisa la URL_API.";
    totalPersonas.textContent = "";
  }
}

async function guardarViaje() {
  const mensaje = document.getElementById("mensaje-form");
  const viaje = {
    nombre: document.getElementById("nombre").value.trim(),
    correo: document.getElementById("correo").value.trim(),
    llegada: document.getElementById("llegada").value,
    personas: document.getElementById("personas").value,
    region: document.getElementById("region").value,
    comentarios: document.getElementById("comentarios").value.trim()
  };

  if (!viaje.nombre || !viaje.correo || !viaje.llegada || !viaje.region) {
    mensaje.textContent = "Completa nombre, correo, fecha de llegada y región.";
    return;
  }

  const editando = idEditando !== null;
  const direccion = editando ? `${URL_API}/${idEditando}` : URL_API;

  try {
    mensaje.textContent = "Guardando...";
    const respuesta = await fetch(direccion, {
      method: editando ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(viaje)
    });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    mensaje.textContent = editando ? "Viaje actualizado." : "Viaje guardado.";
    limpiarFormulario();
    await cargarViajes();
  } catch (error) {
    console.error(error);
    mensaje.textContent = "No se pudo guardar el viaje.";
  }
}

async function eliminarViaje(id) {
  const mensaje = document.getElementById("mensaje-lista");
  if (!confirm("¿Eliminar este viaje?")) return;

  try {
    mensaje.textContent = "Eliminando...";
    const respuesta = await fetch(`${URL_API}/${id}`, { method: "DELETE" });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    await cargarViajes();
  } catch (error) {
    console.error(error);
    mensaje.textContent = "No se pudo eliminar el viaje.";
  }
}

async function editarViaje(id) {
  try {
    const respuesta = await fetch(`${URL_API}/${id}`);
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const viaje = await respuesta.json();

    document.getElementById("nombre").value = viaje.nombre;
    document.getElementById("correo").value = viaje.correo;
    document.getElementById("llegada").value = viaje.llegada;
    document.getElementById("personas").value = viaje.personas;
    document.getElementById("region").value = viaje.region;
    document.getElementById("comentarios").value = viaje.comentarios || "";

    idEditando = id;
    document.getElementById("titulo-form").textContent = "Editar viaje";
    document.getElementById("boton-guardar").textContent = "Guardar cambios";
    document.getElementById("boton-cancelar").hidden = false;
    document.getElementById("mensaje-form").textContent = "";
    document.getElementById("nombre").focus();
  } catch (error) {
    console.error(error);
    document.getElementById("mensaje-form").textContent = "No se pudo cargar el viaje.";
  }
}

function cancelarEdicion() {
  limpiarFormulario();
  document.getElementById("mensaje-form").textContent = "";
}

function limpiarFormulario() {
  document.getElementById("nombre").value = "";
  document.getElementById("correo").value = "";
  document.getElementById("llegada").value = "";
  document.getElementById("personas").value = "2";
  document.getElementById("region").value = "";
  document.getElementById("comentarios").value = "";
  idEditando = null;
  document.getElementById("titulo-form").textContent = "Nuevo viaje";
  document.getElementById("boton-guardar").textContent = "Guardar viaje";
  document.getElementById("boton-cancelar").hidden = true;
}
