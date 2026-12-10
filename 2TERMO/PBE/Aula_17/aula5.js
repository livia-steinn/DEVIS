const{ carregarDados } = require("./aula1.js");

function adicionarMaquinasComValidacao(novaMaquina) {
    const maquinas = carregarDados();


//Verificar se exisre o mesmo ID
const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

if (idJaExiste) {
    console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}`);
}
maquinas.push(novaMaquina);
salvarMaquinas(maquinas);
console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`);
return true;
}

//teste de gravação
adicionarMaquinasComValidacao({ id: 1, nome: "Torno", setor: "usinagem", status: "operacional" }); //Deve falhar
adicionarMaquinasComValidacao({ id: 2, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional" }); //Deve salvar
