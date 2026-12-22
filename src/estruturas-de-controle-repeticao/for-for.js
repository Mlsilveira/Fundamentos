for (let linha=1; linha <= 3; linha++) {
   let textoDaLinha = '';
    for(let coluna =1; coluna <= 3; coluna++) {
        textoDaLinha += `[${linha}-${coluna}] `;
    }
    console.log(textoDaLinha);
}

///Loop dentro de loop, ou seja, um loop dentro do outro. O primeiro loop é responsável por controlar as linhas 
// e o segundo loop é responsável por controlar as colunas. A cada iteração do primeiro loop, 
// o segundo loop é executado completamente, resultando na impressão de todas as colunas para cada linha.

//isso se chama aninhamento de loops, onde um loop é colocado dentro de outro. É uma técnica útil para percorrer estruturas de dados bidimensionais, como matrizes ou tabelas, onde precisamos iterar sobre linhas e colunas simultaneamente.
