const campoSenha = document.getElementById('senha');
const btnAtualizar = document.getElementById('btn-atualizar');
const btnCopiar = document.getElementById('btn-copiar');

const sliderTamanho = document.getElementById('tamanho-slider');
const valorTamanho = document.getElementById('valor-tamanho');

const chkMaiusculas = document.getElementById('maiusculas');
const chkMinusculas = document.getElementById('minusculas');
const chkNumeros = document.getElementById('numeros');
const chkSimbolos = document.getElementById('simbolos');

const barraForca = document.getElementById('barra-forca');
const textoForca = document.getElementById('texto-forca');

const maiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const minusculas = 'abcdefghijklmnopqrstuvwxyz';
const numeros = '0123456789';
const simbolos = '!@#$%^&*()_+-=[]{}|;:,.<>?';

function gerarSenha() {
  let conjunto = '';
  if (chkMaiusculas.checked) conjunto += maiusculas;
  if (chkMinusculas.checked) conjunto += minusculas;
  if (chkNumeros.checked) conjunto += numeros;
  if (chkSimbolos.checked) conjunto += simbolos;

  if (!conjunto) {
    campoSenha.value = 'Selecione uma opção!';
    atualizarForca(0);
    return;
  }

  let senha = '';
  const tamanho = parseInt(sliderTamanho.value);

  for (let i = 0; i < tamanho; i++) {
    const iAleatorio = Math.floor(Math.random() * conjunto.length);
    senha += conjunto[iAleatorio];
  }

  campoSenha.value = senha;
  calcularForca(senha, conjunto.length);
}

function calcularForca(senha, tamanhoConjunto) {
  const tamanho = senha.length;
  // Cálculo simplificado de entropia
  const pontos = tamanho * Math.log2(tamanhoConjunto || 1);

  if (pontos < 40) {
    barraForca.style.width = '30%';
    barraForca.style.backgroundColor = '#f85149'; // Vermelho
    textoForca.innerText = 'Força: Fraca';
  } else if (pontos < 65) {
    barraForca.style.width = '65%';
    barraForca.style.backgroundColor = '#e3b341'; // Amarelo
    textoForca.innerText = 'Força: Média';
  } else {
    barraForca.style.width = '100%';
    barraForca.style.backgroundColor = '#238636'; // Verde
    textoForca.innerText = 'Força: Forte';
  }
}

// Atualizar valor do slider em tempo real
sliderTamanho.addEventListener('input', () => {
  valorTamanho.innerText = sliderTamanho.value;
  gerarSenha();
});

// Escutar mudanças nos checkboxes e botões
[chkMaiusculas, chkMinusculas, chkNumeros, chkSimbolos].forEach(chk => {
  chk.addEventListener('change', gerarSenha);
});

btnAtualizar.addEventListener('click', gerarSenha);

// Copiar para a área de transferência
btnCopiar.addEventListener('click', () => {
  if (campoSenha.value && campoSenha.value !== 'Selecione uma opção!') {
    navigator.clipboard.writeText(campoSenha.value);
    const textoOriginal = btnCopiar.innerText;
    btnCopiar.innerText = '✅ Copiado!';
    setTimeout(() => {
      btnCopiar.innerText = textoOriginal;
    }, 1500);
  }
});

// Inicialização
gerarSenha();