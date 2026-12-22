let nota1 = (Math.random() * 10).toFixed(2);
let nota2 = (Math.random() * 10).toFixed(2);

const notaFinal = (Number(nota1) + Number(nota2)) / 2;

let nameStudent = 'João'

if (notaFinal >= 9) {
    console.log('Quadro de Honra', + notaFinal)
    console.log('Parabens, fez mais que sua obrigação!')
}else if (notaFinal >= 7) {
    console.log('Quase quase, passou raspando em, aprovado!', + notaFinal)
}else {
    console.log('Reprovado, estude mais, sua nota foi', + notaFinal)
}
console.log(`${nameStudent} - Nota final: ${notaFinal}`)