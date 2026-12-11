/* 
01 - Frase de saudação no topo da página
*/
// Capturar o elemento HTML identificado pelo id saudacao
const variavelSaudacao = document.getElementById("saudacao")
// Obter a hora atual 
const hora = new Date().getHours()

if(hora < 12){
    variavelSaudacao.textContent = "Bom dia! que tal um espresso para começar?"
} else if (hora < 18){
    variavelSaudacao.textContent = "Boa tarde! Hora do cafezinho com bolo."
} else{
    variavelSaudacao.textContent = "Boa noite! Um descafeinado para relaxar" 
}

/*
02 - Frase alternada
*/
// Primeiro um array com uma lista de frases
const frases = [
    "Primeiro o café, depois o mundo",
    "Café bom é café fresquinho",
    "A vida acontece, o café ajuda",
    "Um café e um bom papo resolvem muita coisa",
    "Um café para cada gosto. Escolha o seu"
]

// Definir o que acontece quando o botão é pressionado
const botaoFrase = document.getElementById("btn-frase")
const frase = document.getElementById("frase") 
botaoFrase.addEventListener("click", function (){
    //console.log("clicou no botão")

    // Sortear um número entre 0 e 4
    // frases.length retorna a quantidade de itens do array
    // Math.random() sorteia um número entre 0 e 1. Ex: 0.12, 0.87, 0.45
    // Math.floor arredonda para baixo um número
    // 0.45 * 5 = 2.25 
    const numeroSorteado = Math.floor(Math.random() * frases.length)

    // Buscar a frase que está na posição sorteada
    const fraseSorteada = frases[numeroSorteado]

    // Exibir a frase sorteada
    frase.textContent = fraseSorteada 
} )

/*
03 - Quantos cafés por dia 
*/
let cafes = 0      /* usei let porque o valor vai mudar */
const botaoMenos = document.getElementById("btn-menos")
const botaoMais = document.getElementById("btn-mais")
const numeroCafes = document.getElementById("numero-cafes")
const avisoCafes = document.getElementById("aviso-cafes")

// Função que será reaproveitada pelos dois botões + e -
function atualizarContador(){
    numeroCafes.textContent = cafes /* inicialmente 0, depois muda */
    if (cafes == 0) {
        avisoCafes.textContent = "Ainda nenhum? corre aqui!"
    } else if (cafes <=3 ) {
        avisoCafes.textContent = "Na medida certa. Bom proveito!"
    } else {
        avisoCafes.textContent = "Opa! Que tal um copo de água agora?"
    }  if (cafes >= 8) {
        avisoCafes.textContent = "Vamos para com o café por hoje amigo pelo seu bem "
    }
}

botaoMenos.addEventListener("click", function (){
   if (cafes > 0){
     cafes -= 1
    atualizarContador()
   }
    
})
botaoMais.addEventListener("click" ,function (){
    cafes += 1
    atualizarContador()
})

/*
04 - Mostrar e esconder elementos
*/

const botaoSecreto = document.getElementById("btn-secreto")
const cardapioSecreto = document.getElementById("cardapio-secreto")

botaoSecreto.addEventListener("click", function() {
    // Adiciona e remove a classe escondido da div
    cardapioSecreto.classList.toggle("escondido")
    
})

/*
05 - Troca de imagens
*/

const fotoBebida = document.getElementById("foto-bebida")    /* foto principal */
const botoesBebida = document.querySelectorAll(".btn-bebida") /* todos os botões */ 

botoesBebida.forEach(function (botaoClicado) {
    botaoClicado.addEventListener("click", function() {
      console.log(botaoClicado)
      const novaFoto = botaoClicado.getAttribute("data-foto")
      const novaDescricao = botaoClicado.getAttribute("data-descricao")
      console.log(novaFoto)
      console.log(novaDescricao)  
      /* troca a imagem principal pela foto clicada */
      fotoBebida.setAttribute("src", novaFoto)
      fotoBebida.setAttribute("alt", novaDescricao)

      botoesBebida.forEach(function (outroBotao) {
        /* remove a classe ativo de todos os botões */
        outroBotao.classList.remove("ativo")
      })
           /* Adiciona a classe ativo apenas no botão clicado */
           botaoClicado.classList.add("ativo")

    })
    

})

/*
06 - FORMULÁRIO DE PEDIDO ONLINE
*/

// Pegar os campos do formulário
const formPedido = document.getElementById("form-pedido")
const campoItem = document.getElementById("item-pedido")
const listaPedido = document.getElementById("lista-pedido")
const totalPedido = document.getElementById("total-pedido")

// Criar uma função para calcular a quantidade de itens no pedido
function atualizarTotal(){

    // children = os <li> que estão dentro da <ul>
    const quantidade = listaPedido.children.length

    if(quantidade === 0){
        totalPedido.textContent = "Seu pedido está vazio"
    }else{
        totalPedido.textContent = "Itens no pedido: " + quantidade
    }
    
}

// Quando o botão do formulário for clicado 
formPedido.addEventListener("submit", function (event) {
   event.preventDefault()       /* impede que o formulário recarregue a página */

// Recupera o texto digitado 
const textoDigitado = campoItem.value.trim()    /* trim() tira os espaços vazios das pontas */
if (textoDigitado === ""){
  campoItem.focus()
  return       // return interrompe a execução
} 




   // Cria o <li> e coloca o texto digitado nele
   const item = document.createElement("li")
   item.textContent = textoDigitado

   // Criar o botão de remover e colocar dentro do <li>
   const botaoRemover = document.createElement("button")
   botaoRemover.type = "button"
   botaoRemover.className = "btn-remover"
   botaoRemover.innerHTML = "<i class='bi bi-x-lg'></i>"
   item.appendChild(botaoRemover)
   
   // Remover o item quando clicado 
   botaoRemover.addEventListener("click", function () {
      item.remove()
      atualizarTotal()
   })

   // Insere o <li> com o texto dentro da <ul>
   listaPedido.appendChild(item)

   // Limpar o campo de digitação
   campoItem.value = ""
   campoItem.focus()                 /* colocar cursor de volta no campo */
   atualizarTotal() 
})