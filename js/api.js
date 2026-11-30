const URL_USUARIOS = 'https://jsonplaceholder.typicode.com/users';

async function obtenerCompas() {
  const respuesta = await fetch(URL_USUARIOS);

  if (!respuesta.ok) {
    throw new Error('La API respondió con estado ' + respuesta.status);
  }

  const usuarios = await respuesta.json();
  return usuarios.map(function (usuario) {
    return usuario.name;
  });
}
