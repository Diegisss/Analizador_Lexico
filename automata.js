let tabla, i;
tabla = {};
i=0;

function crearEstado(){
    let nombre;
    nombre = "q" + i;

    if(!tabla[nombre]){
        tabla[nombre] = {};
        i++;
    }
    return nombre;
}

function agregarTransicion(origen, destino, simbolo){
    if(!tabla[origen]){
        tabla[origen] = {};
    }
    if(!tabla[origen][simbolo]){
        tabla[origen][simbolo] = [];
    }
    tabla[origen][simbolo].push(destino);
}

function simbolo(caracter){
    let inicio, fin;
    inicio = crearEstado();
    fin = crearEstado();

    agregarTransicion(inicio, fin, caracter);

    return {inicio, fin};
}

function concatenar(a,b){
    agregarTransicion(a.fin, b.inicio, "ε");
    return {inicio: a.inicio, fin: b.fin};
}

function union(a,b){
   let inicio, fin;
   inicio = crearEstado();
   fin = crearEstado();
   agregarTransicion(inicio, a.inicio, "ε");
   agregarTransicion(inicio, b.inicio, "ε");
   agregarTransicion(a.fin, fin, "ε");
   agregarTransicion(b.fin, fin, "ε");
   return {inicio, fin};
}

function estrella(a){
    let inicio, fin;
    inicio = crearEstado();
    fin = crearEstado();
    agregarTransicion(inicio, fin, "ε");
    agregarTransicion(inicio, a.inicio, "ε");
    agregarTransicion(a.fin, a.inicio, "ε");
    agregarTransicion(a.fin, fin, "ε");
    return {inicio, fin};
}

export { tabla, simbolo, concatenar, union, estrella };