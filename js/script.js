let butao = document.getElementById('butao')
console.log(butao);
butao.addEventListener('click', () => alert('Ba..baka, 👉​👈​')) 

let nomeCompleto = "Matheus"
let idade = 32
let temHabilidade = true
let peso = null
const altura = 1.68

// console.log(altura)

let carroCor = "Vermelho"
let carroAno = 2008
let carroModelo = "onix"
let carroMotor = 1.6


let carro = {
    cor: "Vermelho",
    carroAno: 2008,
    carroModelo: "onix",
    carroMotor: 1.6
}

// console.log('carro')

let cliente = {
    nome: "Marcelo",
    idade: 24,
    altura: 1.93,
    sabeProgramar: false,
    nickName: "Crastrin"
}

// Vetor

let amigos = ["Maria", "Julia", "Pedro"];
amigos [1] = "marinho"

// funções

function validaVenda(status, valor) {
    console.log("Sua venda foi: " + status + "o valor foi: " + valor);
}

// validaVenda("Aprovada", 200);

function desconto(valor) {
    let valorDesconto = valor = valor - (valor * 0.20);
    return valorDesconto;
}

let venda = 300

let valComorDesconto = desconto(venda);
//console.log(valComorDesconto);

let velocidade = 90;
let limite = velocidade > 100 ? "alta" : "baixa";
//console.log(limite);

// for

for(i = 9; i <= 10; i++);
//console.log("Número: " + i);

