function mover(Tabla_transiciones, estados, simbolo){
    let destinos = new Set();
    estados.forEach(estado => {
        if(Tabla_transiciones[estado] && Tabla_transiciones[estado][simbolo]){
            Tabla_transiciones[estado][simbolo].forEach(x => {
                destinos.add(x);
            });
        }
    });
    return destinos;
}

function cerraduraEpsilon(Tabla_transiciones, estados){
    let pila, conjunto, actual;
    pila = [];
    conjunto = new Set();
    estados.forEach(estado =>{
        pila.push(estado);
        conjunto.add(estado);
    });
    while(pila.length){
        actual = pila.pop();
        if(Tabla_transiciones[actual] && Tabla_transiciones[actual]["ε"]){
            Tabla_transiciones[actual]["ε"].forEach(destino => {
                if(!conjunto.has(destino)){
                    conjunto.add(destino);
                    pila.push(destino);
                }
            });
        }
    }
    return conjunto;
}

function evaluar(Tabla_transiciones, inicio, fin, cadena){
    let actuales, letra
    actuales = cerraduraEpsilon(Tabla_transiciones, new Set([inicio]));
    for(letra of cadena){
        actuales = cerraduraEpsilon(Tabla_transiciones, mover(Tabla_transiciones, actuales, letra));
    }
    return actuales.has(fin);
}

export { mover, cerraduraEpsilon, evaluar };