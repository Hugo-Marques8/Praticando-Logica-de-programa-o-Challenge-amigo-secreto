let listaNomes = [];
function adicionarAmigo() {
    let inputNome = document.getElementById('amigo').value;
    listaNomes.push(inputNome);
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = ('listaAmigos',listaNomes);
}
function sortearAmigo() {
    let sorteio = Math.floor(Math.random() * listaNomes.length);
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = ('resultado', listaNomes[sorteio]);
}