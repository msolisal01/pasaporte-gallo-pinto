const CLAVE_VISITAS = 'pasaporteGalloPinto.visitas';

function cargarVisitas() {
  try {
    const textoGuardado = localStorage.getItem(CLAVE_VISITAS);
    if (textoGuardado === null) {
      return [];
    }
    return JSON.parse(textoGuardado);
  } catch (error) {
    return [];
  }
}

function guardarVisitas(visitas) {
  try {
    localStorage.setItem(CLAVE_VISITAS, JSON.stringify(visitas));
    return true;
  } catch (error) {
    return false;
  }
}
