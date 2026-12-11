const fs = require('node.fs');// Importa outro arquivo 
const path = require("node:path");

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');// É caminho do arquivo maquinas.json

function carregarDados() {// Função usada para carregar os dados do arquivo JSON
    try{
        if(!fs.existsSync(CAMINHO_ARQUIVO)){// Verifica se o arquivo existe
            console.warn("aviso: 'maquinas.json' nao encontrado. Inicianso lista vazia");// Retorna uma lista vazia quando o arquivo não existe
            return[];
        }   
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');// Lê o arquivo como texto
        if(!texto.trim()){
            return[];
        }
        return JSON.parse(texto);// Converte o texto JSON em um array 
    } catch(erro) {// Mostra uma mensagem caso ocorra algum erro
        console.error("Erro critico ao carregar dados:", error.message);// Retorna uma lista vazia para evitar que o programa pare
        return[];
    }
}
const dados = carregarDados();// Carrega os dados e guarda na variável "dados"
console.log("Maquinas carregadas com sucesso:", dados.length);// Mostra quantas máquinas foram carregadas

module.exports = {// Exporta a função para que ela possa ser usada em outros arquivos
    carregarDados
}
