/*let Tabla_transiciones, inicio, fin;

Tabla_transiciones = {
    q0: {a: ["q1"]},
    q1: {"ε": ["q7"]},
    q2: {b: ["q3"]},
    q3: {"ε": ["q4"]},
    q4: {c: ["q5"]},
    q5: {"ε": ["q7"]},
    q6: {"ε": ["q0", "q2", "q8"]},
    q7: {"ε": ["q6", "q8"]},
    q8: {d: ["q9"]},
    q9: {}
};

inicio = "q6";
fin = "q9";*/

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

let tabla = {
    q0: {a: ["q1"]},
    q1: {"ε": ["q7"]},
    q2: {b: ["q3"]},
    q3: {"ε": ["q4"]},
    q4: {c: ["q5"]},
    q5: {"ε": ["q7"]},
    q6: {"ε": ["q0", "q2", "q8"]},
    q7: {"ε": ["q6", "q8"]},
    q8: {d: ["q9"]},
    q9: {}
};
inicio = "q6";
fin = "q9";

let tabla2 = {
    q0: { a: ["q0"], "ε": ["q1"] },
    q1: { b: ["q1"] }
};
let inicio2 = "q0";
let fin2 = "q1";

console.log(evaluar(tabla2, inicio2, fin2, ""))