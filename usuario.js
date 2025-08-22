import Cuenta from './cuenta.js'

class Usuario{
    #username; #password; #misCuentas = [];
    constructor(nombreUsu,contrasenia,primeraCuenta){
        this.#username = nombreUsu;
        this.#password = contrasenia;
        if(primeraCuenta instanceof Cuenta){
            this.#misCuentas.push(primeraCuenta);
        }
    }

    get username(){
        return this.#username;
    }

    get password(){
        return this.#password;
    }

    get misCuentas(){
        return this.#misCuentas;
    }

    set password(nuevaContrasenia){
        this.#password = nuevaContrasenia;
    }

    addAcount(cuenta){
        if(cuenta instanceof Cuenta){
            this.#misCuentas.push(cuenta)
        }
        else{
            alert("La cuenta debe ser de tipo Cuenta");
        }
    }
}

export default Usuario;