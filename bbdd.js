import Cuenta from './cuenta.js';
import Usuario from './usuario.js'

let datos = {
    cuentas: [
        new Cuenta("Benjamin Vazquez",500000),
        new Cuenta("Francisco Rada",3500000),
        new Cuenta("Benjamin Vazquez",6000000)
    ],
    usuarios: [
        new Usuario('Benja123','1234',''),
        new Usuario('Admin123','Elpi70','')
    ]
}

datos.usuarios[0].addAcount(datos.cuentas[0]);
datos.usuarios[1].addAcount(datos.cuentas[1]);
datos.usuarios[0].addAcount(datos.cuentas[2]);

export default datos;