console.log(typeof '123')
console.log(typeof '8.7')
console.log(typeof true)
console.log(typeof false)
console.log(typeof 'Olá, mundo!')

/// qual a diferença entre let e var?
// let é usado para declarar variáveis com escopo de bloco, 
// enquanto var tem escopo de função. Isso significa que variáveis 
// declaradas com let só são acessíveis dentro do bloco em que foram definidas,
//  enquanto variáveis declaradas com var podem ser acessadas em toda a função em que foram definidas.


var idade = 25;
var nome = 'Matheus';
var altura = 1.83;
var cidade = 'São Paulo';
var pais = 'Brasil';


idade = 23;

console.log('Olá, meu nome é ' + nome +', tenho '+ idade +' anos, minha altura é '+ altura +' metros, moro em '+ cidade +', '+ pais +'.');