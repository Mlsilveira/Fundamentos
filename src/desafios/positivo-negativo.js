const MIN = -423;
const MAX = 533;

let qntpositivo = 0;
let qntnegativo = 0;

for (let i = MIN; i<= MAX; i++) {
    if (i < 0 && i % 2 === -1) {
        qntnegativo++;
 } else if (i > 0 && i % 2 === 0) {
    qntpositivo++;
 }
}

console.log(`Quantidade de números pares positivos: ${qntpositivo}`);
console.log(`Quantidade de números ímpares negativos: ${qntnegativo}`);