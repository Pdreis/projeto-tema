const botao = document.getElementById("botaoTema")
const corpoPagina = document.body
const caixa = document.getElementById("caixa")
const titulo = document.getElementById("titulo")
const texto = document.getElementById("texto")

let modoEscuroAtivado = false
botao.addEventListener("click", () => {
    if(modoEscuroAtivado === true){
        corpoPagina.style.backgroundColor = "#ffffff"
        corpoPagina.style.color = "#000000"
        caixa.style.backgroundColor = "#f4f4f4f4"
        caixa.style.border = "1px solid #123456" // muda a borda da caixa
        botao.style.backgroundColor = "#000000"
        botao.style.color = "#FFFFFF"
        botao.style.border = "none" // retira a borda do botao que já vem setada
        titulo.style.color = "#222222" // muda a cor da letra no titulo
        texto.style.color = "#333333"// muda a cor da letra no texto
        botao.innerText = "Ativar modo escumro" // muda o texto do botão
        modoEscuroAtivado = false // indica que o modo escuro não está mais ativado
        } 
        else {
        corpoPagina.style.backgroundColor = "#1E1E1E1E"
        corpoPagina.style.color = "#FFFFFF"
        caixa.style.backgroundColor = "#333333"
        caixa.style.border = "1px solid #FFFFFF" // muda a borda da caixa
        botao.style.backgroundColor = "#FFFFFF"
        botao.style.color = "#000000"
        botao.style.border = "none" // retira a borda do botao que já vem setada
        titulo.style.color = "#00FFFF" // muda a cor da letra no titulo
        texto.style.color = "#FFFfFF"// muda a cor da letra no texto
        botao.innerText = "Ativar modo claro" //
        modoEscuroAtivado = true
        }
})