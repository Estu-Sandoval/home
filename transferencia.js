import datos from "./bbdd.js";

let userLogued = localStorage.getItem('nombre_usuario');

let user = datos.usuarios.find(usuario=> usuario.username === userLogued);

console.log(user.misCuentas)