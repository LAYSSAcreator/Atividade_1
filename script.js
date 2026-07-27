
let vetor_lista = [];

const input = document.getElementById('list');
const btAdicionar = document.getElementById('botao');
const lista = document.getElementById('montar');

function alimentarVetor(listaAdd){
  vetor_lista.push(listaAdd);
  criarLista();
}

btAdicionar.addEventListener('click', function(){
  const listaDigitada = input.value.trim();

  if (listaDigitada === "") {
    return;
  }

  alimentarVetor(listaDigitada);
  input.value = "";
});

function criarLista() {
  lista.innerHTML = "";

  for (let i = 0; i < vetor_lista.length; i++) {
    const li = document.createElement('li');

    li.textContent = vetor_lista[i];

    const btnRemover = document.createElement('button');
    btnRemover.textContent = "Remover";
    btnRemover.style.marginLeft = "10px";

    btnRemover.onclick = function() {
      removerTarefa(i);
    }

    li.appendChild(btnRemover);
    lista.appendChild(li);
  }
}

function removerDesafio(indice) {
  vetor_lista.splice(indice, 1);
  criarLista();
}
