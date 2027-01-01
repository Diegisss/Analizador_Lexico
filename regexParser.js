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