import datos from "./bbdd.js"; /* Trae el objeto datos desde el arhivo "bbdd.js" */

const boxUser = document.getElementById("username"); /* Obtiene la referencia al elemento con Id = "username" del documento HTML */

const boxPass = document.getElementById("password");

const btnIniciar = document.getElementById("iniciar");

btnIniciar.addEventListener("click", ()=>{ /* Agrega un oyente de eventos click para ejecutar la función pasada por el parámetro*/
    let valido = datos.usuarios.find(user => user.username === boxUser.value && user.password === boxPass.value);

    if(valido){
        alert("Iniciaste sesión");
        localStorage.setItem("nombre_usuario",valido.username)
        window.location.href = "./transferencia.html"
    }
})

