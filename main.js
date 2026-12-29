//1 - mapear cada item

//dentro do html (document) procure (querySelector) o a classe botao-menu
//o '.' na frente da classe é o indicador que aquele item é uma classe
const botao = document.querySelector('.botao-menu')
const menuLateral = document.querySelector('.menu-lateral')
const conteudo = document.querySelector('.conteudo')
const background = document.querySelector('.background')

//2 - definir funções
//avisa se ocorrer algum evento com o botão
//() => {} isso é uma abrevisação de função
//quando o botão for clicado ele adicionara a classe ativo para o (menu lateral, background, botao, conteudo)
botao.addEventListener('click', () => {
    menuLateral.classList.toggle('ativo')
    botao.classList.toggle('ativo')
    conteudo.classList.toggle('ativo')
    background.classList.toggle('ativo')
    document.body.style.backgroundColor=menuLateral.classList.contains('ativo') ? '#282D42' : '#6a7eeb'
})

background.addEventListener('click', () => {
    menuLateral.classList.remove('ativo')
    botao.classList.remove('ativo')
    conteudo.classList.remove('ativo')
    background.classList.remove('ativo')
    document.body.style.backgroundColor = '#6a7eeb'
})