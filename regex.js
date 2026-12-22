let Tabla_transiciones, inicio, fin;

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
fin = "q9";

function mover(estados, simbolo){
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

function cerraduraEpsilon(estados){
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
