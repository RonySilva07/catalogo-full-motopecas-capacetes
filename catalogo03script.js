const imagens = document.querySelectorAll('.imagem-produto');
const modal = document.getElementById('modal-galeria');
const imagemModal = document.getElementById('imagem-modal');
const fechar = document.querySelector('.fechar');
const setaAnterior = document.querySelector('.seta-anterior');
const setaProxima = document.querySelector('.seta-proxima');

let indiceAtual = 0;
const todasImagens = Array.from(imagens);

imagens.forEach((imagem, index) => {
    imagem.addEventListener('click', () => {
        modal.style.display = 'block';
        imagemModal.src = imagem.src;
        indiceAtual = index;
    });
});

fechar.addEventListener('click', () => {
    modal.style.display = 'none';
});

setaAnterior.addEventListener('click', () => {
    indiceAtual = (indiceAtual > 0) ? indiceAtual - 1 : todasImagens.length - 1;
    imagemModal.src = todasImagens[indiceAtual].src;
});

setaProxima.addEventListener('click', () => {
    indiceAtual = (indiceAtual < todasImagens.length - 1) ? indiceAtual + 1 : 0;
    imagemModal.src = todasImagens[indiceAtual].src;
});