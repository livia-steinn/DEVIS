const busca = require('./aula1') //Importa o arquivo aula1.js
function buscarPorId(maquinas, id) { //Define a função que busca uma máquina pelo ID
    const encontrada = maquinas.find((m) => m.id === id); //Procura a máquina com o ID
    return encontrada ?? null; //Retorna a máquina encontrada ou null
}

const lista = busca.carregarDados(); // Carrega os dados das máquinas

const busca1 = buscarPorId(lista, 2); // Busca a máquina com ID 2
console.log("Busca ID 2: ", busca1 ? busca1.nome : "Maquina nao encontrada."); // Mostra o nome ou uma mensagem de erro

const busca2 = buscarPorId(lista, 99); // Busca a máquina com ID 99
console.log("Busca ID 99: ", busca2 ? busca2.nome : "Maquina nao encontrada."); // Mostra o nome ou uma mensagem de erro
