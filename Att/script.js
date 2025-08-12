
const API_URL = 'https://api-mural.onrender.com/recados';
const recadoList = document.getElementById('recado-list');
const btnOrdenarAutor = document.getElementById('btn-ordenar-autor');
const btnOrdenarData = document.getElementById('btn-ordenar-data');
const btnAtualizar = document.getElementById('btn-atualizar');
const mensagemErro = document.getElementById('mensagem-erro');


const btnAddRecado = document.getElementById('btn-add-recado');
const modalAdicionarRecado = document.getElementById('modal-adicionar-recado');
const modalCloseBtn = document.querySelector('.modal-close-btn');
const formRecado = document.getElementById('form-recado');

let recados = [];
let ordenacaoAtual = { tipo: null, direcao: 'asc' };

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function createRecadoCard(recado) {
  const li = document.createElement('li');
  li.className = 'post-it';
  
  li.innerHTML = `
    <h3 class="post-it-author">${recado.autor || 'Anônimo'}</h3>
    <p class="post-it-message">${recado.mensagem || ''}</p>
    <time class="post-it-date">${formatDate(recado.data_criacao)}</time>
  `;
  
  return li;
}

function renderRecados() {
  recadoList.innerHTML = '';
  mensagemErro.hidden = true;

  if (!recados.length) {
    recadoList.innerHTML = '<li class="empty-list">Nenhum recado encontrado.</li>';
    return;
  }

  const frag = document.createDocumentFragment();
  recados.forEach(r => frag.appendChild(createRecadoCard(r)));
  recadoList.appendChild(frag);
}

function fetchRecados() {
  recadoList.innerHTML = '<li class="loading-list">Carregando recados...</li>';
  fetch(API_URL)
    .then(res => {
      if (!res.ok) throw new Error(`Erro ${res.status}`);
      return res.json();
    })
    .then(data => {
      recados = Array.isArray(data) ? data.slice() : [];
      ordenacaoAtual = { tipo: null, direcao: 'asc' };
      renderRecados();
    })
    .catch(err => {
      recadoList.innerHTML = '';
      mensagemErro.textContent = 'Erro ao carregar recados: ' + err.message;
      mensagemErro.hidden = false;
    });
}

async function postRecado(recado) {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(recado),
    });

    if (!res.ok) {
      throw new Error(`Erro ao enviar recado: ${res.status}`);
    }

    const data = await res.json();
    console.log('Recado adicionado com sucesso:', data);
    
    modalAdicionarRecado.style.display = 'none';
    fetchRecados();
    alert('Recado publicado com sucesso!');
  } catch (err) {
    console.error('Falha ao adicionar recado:', err);
    alert('Erro ao publicar recado. Tente novamente mais tarde.');
  }
}

function handleSort(tipo) {
  if (!recados.length) return;

  const direcao = (ordenacaoAtual.tipo === tipo && ordenacaoAtual.direcao === 'asc') ? 'desc' : 'asc';

  if (tipo === 'autor') {
    recados.sort((a, b) => {
      const result = (a.autor || '').localeCompare(b.autor || '', 'pt-BR', { sensitivity: 'base' });
      return direcao === 'asc' ? result : -result;
    });
  } else if (tipo === 'data') {
    recados.sort((a, b) => {
      const dateA = new Date(a.data_criacao);
      const dateB = new Date(b.data_criacao);
      return direcao === 'asc' ? dateA - dateB : dateB - dateA;
    });
  }
  
  ordenacaoAtual = { tipo, direcao };
  const btn = tipo === 'autor' ? btnOrdenarAutor : btnOrdenarData;
  const outroBtn = tipo === 'autor' ? btnOrdenarData : btnOrdenarAutor;
  
  btn.setAttribute('aria-pressed', 'true');
  outroBtn.setAttribute('aria-pressed', 'false');
  btn.textContent = `Ordenar por ${tipo} (${direcao === 'asc' ? 'A→Z' : 'Z→A'})`;
  outroBtn.textContent = `Ordenar por ${outroBtn.id.includes('autor') ? 'autor (A→Z)' : 'data'}`;

  renderRecados();
}


btnOrdenarAutor.addEventListener('click', () => handleSort('autor'));
btnOrdenarData.addEventListener('click', () => handleSort('data'));
btnAtualizar.addEventListener('click', fetchRecados);
document.addEventListener('DOMContentLoaded', fetchRecados);

btnAddRecado.addEventListener('click', () => {
  modalAdicionarRecado.style.display = 'flex';
  formRecado.reset();
});

modalCloseBtn.addEventListener('click', () => {
  modalAdicionarRecado.style.display = 'none';
  formRecado.reset(); 
});

modalAdicionarRecado.addEventListener('click', (e) => {
  if (e.target === modalAdicionarRecado) {
    modalAdicionarRecado.style.display = 'none';
    formRecado.reset();
  }
});

formRecado.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const autor = document.getElementById('input-autor').value;
  const mensagem = document.getElementById('input-mensagem').value;

  if (autor && mensagem) {
    postRecado({ autor, mensagem });
  } else {
    alert('Por favor, preencha todos os campos.');
  }
});