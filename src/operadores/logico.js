let trabalhoTerca = false;
let trabalhoQuinta = false;

let comprouTV50 = trabalhoTerca && trabalhoQuinta;
let comprouSorvete = trabalhoTerca || trabalhoQuinta;

console.log('Vai comprar a TV?', comprouTV50);
console.log('Vai comprar sorvete?', comprouSorvete);

let ficarMaisSaudavel = !comprouSorvete;
console.log('Vai ficar mais saudável?', ficarMaisSaudavel);