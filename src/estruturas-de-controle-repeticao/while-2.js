let nota = 0;

while (nota <= 9.5) {
    console.log('Voce precisa ser aprovado com louvor!');
    nota = +(Math.random() * 10).toFixed(1);
}

console.log(`A nota é ${nota} foi excelente`);