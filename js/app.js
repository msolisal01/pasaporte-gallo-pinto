const TOTAL_PROVINCIAS = 7;
const CAMPOS_VALIDADOS = ['soda', 'provincia', 'plato', 'calificacion', 'fecha'];

let visitas = [];
let filtroActual = 'todas';

function fechaDeHoy() {
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return anio + '-' + mes + '-' + dia;
}

const reglas = {
  soda: function (valor) {
    const texto = valor.trim();
    if (texto === '') {
      return 'El nombre de la soda es obligatorio.';
    }
    if (texto.length < 3 || texto.length > 40) {
      return 'El nombre debe tener entre 3 y 40 caracteres.';
    }
    return '';
  },

  provincia: function (valor) {
    if (valor === '') {
      return 'Elegí una provincia.';
    }
    return '';
  },

  plato: function (valor) {
    const texto = valor.trim();
    if (texto === '') {
      return 'El plato es obligatorio.';
    }
    if (texto.length < 3) {
      return 'El plato debe tener al menos 3 caracteres.';
    }
    return '';
  },

  calificacion: function (valor) {
    if (valor.trim() === '') {
      return 'La calificación es obligatoria.';
    }
    const numero = Number(valor);
    if (!Number.isInteger(numero) || numero < 1 || numero > 5) {
      return 'La calificación debe ser un número entero entre 1 y 5.';
    }
    return '';
  },

  fecha: function (valor) {
    if (valor === '') {
      return 'La fecha de la visita es obligatoria.';
    }

    if (valor > fechaDeHoy()) {
      return 'La fecha no puede ser futura (Trueno es lento, pero no viaja en el tiempo).';
    }
    return '';
  }
};

function validarCampo(id) {
  const valor = document.getElementById(id).value;
  const mensaje = reglas[id](valor);
  if (mensaje === '') {
    limpiarErrorCampo(id);
    return true;
  }
  mostrarErrorCampo(id, mensaje);
  return false;
}

function calcularResumen(lista) {
  const total = lista.length;

  const suma = lista.reduce(function (acumulado, visita) {
    return acumulado + visita.calificacion;
  }, 0);

  const provinciasSelladas = [];
  lista.forEach(function (visita) {
    if (!provinciasSelladas.includes(visita.provincia)) {
      provinciasSelladas.push(visita.provincia);
    }
  });

  let promedio = '-';
  if (total > 0) {
    const redondeado = Math.round((suma / total) * 10) / 10;
    promedio = Number.isInteger(redondeado) ? redondeado + '.0' : String(redondeado);
  }

  return {
    total: total,
    promedio: promedio,
    provincias: provinciasSelladas.length,
    completo: provinciasSelladas.length === TOTAL_PROVINCIAS
  };
}

function renderizar() {
  const visibles = visitas.filter(function (visita) {
    return filtroActual === 'todas' || visita.provincia === filtroActual;
  });

  let mensajeVacio = 'No hay visitas registradas en ' + filtroActual + '.';
  if (visitas.length === 0) {
    mensajeVacio = 'Todavía no hay visitas registradas. ¡Trueno ya va tarde con la primera soda!';
  }

  pintarTarjetas(visibles, mensajeVacio);
  pintarResumen(calcularResumen(visitas));
}

function guardarYRenderizar() {
  const seGuardo = guardarVisitas(visitas);
  renderizar();
  return seGuardo;
}

function alEnviarFormulario(evento) {
  evento.preventDefault();

  let primerInvalido = '';
  CAMPOS_VALIDADOS.forEach(function (id) {
    const esValido = validarCampo(id);
    if (!esValido && primerInvalido === '') {
      primerInvalido = id;
    }
  });

  if (primerInvalido !== '') {
    mostrarEstadoRegistro('');
    document.getElementById(primerInvalido).focus();
    return;
  }

  const selectCompa = document.getElementById('compa');
  let compa = selectCompa.value;
  if (selectCompa.disabled || compa === '') {
    compa = OPCION_SOLO;
  }

  const visita = {
    id: String(Date.now()),
    soda: document.getElementById('soda').value.trim(),
    provincia: document.getElementById('provincia').value,
    plato: document.getElementById('plato').value.trim(),
    calificacion: Number(document.getElementById('calificacion').value),
    fecha: document.getElementById('fecha').value,
    compa: compa,
    volveria: document.getElementById('volveria').checked,
    favorita: false
  };

  visitas.push(visita);
  const seGuardo = guardarYRenderizar();

  evento.target.reset();
  CAMPOS_VALIDADOS.forEach(function (id) {
    limpiarErrorCampo(id);
  });

  if (seGuardo) {
    mostrarEstadoRegistro('Visita registrada. ¡Una soda más en el pasaporte!');
  } else {
    mostrarEstadoRegistro('Visita registrada, pero este navegador no permitió guardarla para la próxima vez.');
  }
}

function alClicEnTarjetas(evento) {
  const boton = evento.target.closest('button[data-accion]');
  if (boton === null) {
    return;
  }

  const id = boton.closest('.tarjeta').dataset.id;

  if (boton.dataset.accion === 'favorita') {
    const visita = visitas.find(function (v) {
      return v.id === id;
    });
    visita.favorita = !visita.favorita;
    guardarYRenderizar();
  }

  if (boton.dataset.accion === 'borrar') {
    if (confirm('¿Seguro que querés borrar esta visita?')) {
      visitas = visitas.filter(function (v) {
        return v.id !== id;
      });
      guardarYRenderizar();
    }
  }
}

function alCambiarFiltro(evento) {
  filtroActual = evento.target.value;
  renderizar();
}

function registrarValidacionDeCampo(id) {
  const campo = document.getElementById(id);

  campo.addEventListener('blur', function () {
    validarCampo(id);
  });

  function revalidarSiTieneError() {
    if (campo.classList.contains('invalido')) {
      validarCampo(id);
    }
  }
  campo.addEventListener('input', revalidarSiTieneError);
  campo.addEventListener('change', revalidarSiTieneError);
}

function registrarEventos() {
  document.getElementById('form-visita').addEventListener('submit', alEnviarFormulario);
  CAMPOS_VALIDADOS.forEach(registrarValidacionDeCampo);
  document.getElementById('lista-visitas').addEventListener('click', alClicEnTarjetas);
  document.getElementById('filtro-provincia').addEventListener('change', alCambiarFiltro);
}

async function cargarCompas() {
  mostrarCompasCargando();
  try {
    const nombres = await obtenerCompas();
    llenarCompas(nombres);
  } catch (error) {
    mostrarErrorCompas('No se pudieron cargar los compas; podés registrar la visita como \'Fui solo\'.');
  }
}

function esVisitaValida(visita) {
  return visita !== null
    && typeof visita === 'object'
    && typeof visita.id === 'string'
    && typeof visita.soda === 'string'
    && typeof visita.provincia === 'string'
    && typeof visita.plato === 'string'
    && Number.isInteger(visita.calificacion)
    && visita.calificacion >= 1
    && visita.calificacion <= 5
    && typeof visita.fecha === 'string'
    && typeof visita.compa === 'string';
}

function iniciar() {
  visitas = cargarVisitas().filter(esVisitaValida);
  registrarEventos();
  renderizar();
  cargarCompas();
}

iniciar();
