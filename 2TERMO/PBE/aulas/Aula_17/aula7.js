const fs = require('node.fs');
const path = require("node:path"); 

const lista = path.join(__dirname, 'maquinas.json'); 
//Trech base para carregamento do array json ↓
function carregarDados() { 
    if(!fs.existsSync(lista)) 
    return []; 

    const texto = fs.readFileSync(lista, 'utf-8'); 
    if(!texto.trim()) 
    return []; 
    return JSON.parse(texto); 
}

function salvarMaquinas(maquinas) { 
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8'); 
}

// Ativar a trava de segurança do ID
function atualizarMaquina(id, dadosAtualizados) { // Cria uma função que atualiza uma máquina
    const maquinas = carregarDados(); // Carrega a lista de máquinas
    const indice = maquinas.findIndex((m) => m.id === id); // Encontra o indice da máquina pelo ID

    if (indice === -1) { // Verifica se a máquina não foi encontrada
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`);
        return false; 
    }
    //Trava: 
    if('id' in dadosAtualizados && dadosAtualizados.id !== id) { // Verifica se tentaram alterar o ID
        console.warn(`[SEGURANCA] Tentativa de alterar o ID bloqueada. O ID original foi mantido`); 
        delete dadosAtualizados.id; // Remove a tentativa de alterar o ID
    }

    //Mesclar dados atualizados com os antigos
    maquinas[indice] = { // Cria uma máquina atualizada
        ...maquinas[indice],
        ...dadosAtualizados // Adiciona os novos dados
    }
    salvarMaquinas(maquinas); 
    console.log(`[Sucesso] Maquina ID ${id} atualizada com sucesso`),
    maquinas[indice]; // Mostra a máquina atualizada
    return true;
}
console.log("Teste de atualização seguro "); 
atualizarMaquina(3, {
    setor: "Estampagem", 
    status: "manitencao",
    id: 888 
}); 