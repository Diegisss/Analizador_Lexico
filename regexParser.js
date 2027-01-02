function concatenacionExplicita(texto){
    let actual, siguiente, resultado;
    resultado = "";
    for(let i = 0; i< texto.length; i++){
        actual = texto[i];
        resultado += actual;
        if(texto[i+1] !== undefined){
            siguiente = texto[i+1];
            if(actual !== "(" && actual !== "|"){
                if(siguiente !== ")" && siguiente !== "|" && siguiente !== "*"){
                    resultado += ".";
                }
            }
        }   
    }
    return resultado;
}

/*voy a utilizar el algoritmo de Shunting-yard para convertir la nueva cadena a notacion postfija*/
function postfija(resultado){
    let pila, precedencia, salida, actual;
    precedencia = { "*":3, ".":2, "|":1 };
    pila = [];
    salida = "";

    for(let letra of resultado){
        actual = letra;
        if(actual !== "(" && actual !== ")" && precedencia[actual] === undefined) {
            salida += actual;
        }else{
            pila.push(actual);
        }
        
    }
}