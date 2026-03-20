let botao = document.querySelector(".botao-adicionar")
let input = document.querySelector("input")
let quadro = document.querySelector(".quadro")

botao.addEventListener("click", function() {
    let texto = input.value
    if (texto === "") return

    // Criar post-it
    let postit = document.createElement("div")
    let titulo = document.createElement("h3")
    titulo.innerText = texto
    let listaTarefas = document.createElement("div")
    let inputTarefa = document.createElement("input")
    let botaoAdicionarTarefa = document.createElement("button")
    botaoAdicionarTarefa.innerText = "Adicionar Tarefa"

    // Montar post-it
    postit.appendChild(titulo)
    postit.appendChild(inputTarefa)
    postit.appendChild(botaoAdicionarTarefa)
    postit.appendChild(listaTarefas)
    quadro.appendChild(postit)
    input.value = ""

    // Evento para criar tarefas
    botaoAdicionarTarefa.addEventListener("click", function() {
        let textoTarefa = inputTarefa.value
        if (textoTarefa === "") return

        let tarefa = document.createElement("div")
        let textoSpan = document.createElement("span")
        textoSpan.innerText = textoTarefa
        let botaoExcluir = document.createElement("button")
        botaoExcluir.innerText = "🗑️"

        // Evento marcar como concluída
        textoSpan.addEventListener("click", function() {
            tarefa.classList.toggle("concluida")
        })

        // Evento excluir tarefa
        botaoExcluir.addEventListener("click", function() {
            tarefa.remove()
        })

        // Montar tarefa
        tarefa.appendChild(textoSpan)
        tarefa.appendChild(botaoExcluir)
        listaTarefas.appendChild(tarefa)

        // Limpar input da tarefa
        inputTarefa.value = ""
    })
})