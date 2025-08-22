class Cuenta{
    #duenio; #saldo; #idCuenta;
    static #numInstancia = 0;

    constructor(duenio,saldo){
        this.#duenio = duenio;
        this.#saldo = saldo;
        this.#idCuenta = Cuenta.#numInstancia;
        Cuenta.#numInstancia++;
    }

    get duenio(){
        return this.#duenio;
    }

    get saldo(){
        return this.#saldo;
    }

    get idCuenta(){
        return this.#idCuenta;
    }

    set saldo(monto){
        if(typeof monto === 'number'){
            this.#saldo+=monto;
        }
    }
}

export default Cuenta;