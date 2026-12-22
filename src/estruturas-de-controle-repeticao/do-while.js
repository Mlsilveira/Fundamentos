let nota = 10;

// Do While, indicada para uma quantidade indeterminada de repetições,
// pois o bloco de código será executado pelo menos uma vez, mesmo que a condição seja falsa.

do{
    console.log('Voce precisa ser aprovado com louvor!');
    nota = +(Math.random() * 10).toFixed(1);
} while (nota <= 9);

console.log(`A nota é ${nota} foi excelente`);  