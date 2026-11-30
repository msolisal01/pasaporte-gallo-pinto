const OPCION_SOLO = 'Fui solo';

function crearOpcion(valor, texto) {
  const opcion = document.createElement('option');
  opcion.value = valor;
  opcion.textContent = texto;
  return opcion;
}

function mostrarCompasCargando() {
  const select = document.getElementById('compa');
  const mensaje = document.getElementById('mensaje-compas');
  select.replaceChildren(crearOpcion('', 'Cargando compas...'));
  select.disabled = true;
  mensaje.hidden = true;
  mensaje.textContent = '';
}

function llenarCompas(nombres) {
  const select = document.getElementById('compa');
  select.replaceChildren(crearOpcion(OPCION_SOLO, OPCION_SOLO));
  nombres.forEach(function (nombre) {
    select.append(crearOpcion(nombre, nombre));
  });
  select.disabled = false;
}

function mostrarErrorCompas(texto) {
  const select = document.getElementById('compa');
  const mensaje = document.getElementById('mensaje-compas');

  select.replaceChildren(crearOpcion(OPCION_SOLO, OPCION_SOLO));
  select.disabled = false;
  mensaje.textContent = texto;
  mensaje.hidden = false;
}

function mostrarErrorCampo(id, texto) {
  const campo = document.getElementById(id);
  document.getElementById('error-' + id).textContent = texto;
  campo.classList.add('invalido');
  campo.setAttribute('aria-invalid', 'true');
}

function limpiarErrorCampo(id) {
  const campo = document.getElementById(id);
  document.getElementById('error-' + id).textContent = '';
  campo.classList.remove('invalido');
  campo.removeAttribute('aria-invalid');
}

function mostrarEstadoRegistro(texto) {
  document.getElementById('estado-registro').textContent = texto;
}

function crearEstrellas(calificacion) {
  let estrellas = '';
  for (let i = 1; i <= 5; i++) {
    estrellas += i <= calificacion ? '★' : '☆';
  }
  return estrellas;
}

function agregarDato(tarjeta, etiqueta, valor) {
  const linea = document.createElement('p');
  linea.textContent = etiqueta + ': ' + valor;
  tarjeta.append(linea);
}

function crearBoton(texto, accion, clases) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'boton ' + clases;
  boton.dataset.accion = accion;
  boton.textContent = texto;
  return boton;
}

function crearTarjeta(visita) {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'tarjeta';
  tarjeta.dataset.id = visita.id;
  if (visita.favorita) {
    tarjeta.classList.add('favorita');
  }

  const titulo = document.createElement('h3');
  titulo.textContent = visita.soda;
  tarjeta.append(titulo);

  agregarDato(tarjeta, 'Provincia', visita.provincia);
  agregarDato(tarjeta, 'Plato', visita.plato);
  agregarDato(tarjeta, 'Nota', crearEstrellas(visita.calificacion) + ' (' + visita.calificacion + '/5)');
  agregarDato(tarjeta, 'Fecha', visita.fecha);
  agregarDato(tarjeta, 'Compa', visita.compa);
  agregarDato(tarjeta, 'Volvería', visita.volveria ? 'Sí' : 'No');

  const acciones = document.createElement('div');
  acciones.className = 'acciones';

  const botonFavorita = crearBoton(
    visita.favorita ? '★ Favorita' : '☆ Favorita',
    'favorita',
    'boton-secundario'
  );
  if (visita.favorita) {
    botonFavorita.classList.add('activa');
  }

  const botonBorrar = crearBoton('Borrar', 'borrar', 'boton-peligro');

  acciones.append(botonFavorita, botonBorrar);
  tarjeta.append(acciones);
  return tarjeta;
}

function pintarTarjetas(visitas, mensajeVacio) {
  const contenedor = document.getElementById('lista-visitas');
  const vacio = document.getElementById('mensaje-vacio');

  contenedor.replaceChildren();
  visitas.forEach(function (visita) {
    contenedor.append(crearTarjeta(visita));
  });

  if (visitas.length === 0) {
    vacio.textContent = mensajeVacio;
    vacio.hidden = false;
  } else {
    vacio.textContent = '';
    vacio.hidden = true;
  }
}

function pintarResumen(resumen) {
  document.getElementById('resumen-total').textContent = String(resumen.total);
  document.getElementById('resumen-promedio').textContent = resumen.promedio;
  document.getElementById('resumen-provincias').textContent = resumen.provincias + ' de 7';
  document.getElementById('mensaje-completo').hidden = !resumen.completo;
}
