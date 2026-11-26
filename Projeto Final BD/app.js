//Este arquivo roda no Navegador (Cliente)
//Ele não fala com o Neon: chama as rotas /api do nosso server.js

const lista = document.getElementById("lista-categoria")
const formulario = document.getElementById("form-categoria")
const campoDescricao = document.getElementById("descricao")
const mensagem = document.getElementById("mensagem")

async function carregarCategorias() {
    try {
        const resposta = await fetch("/api/categorias")
        const categoriasResposta = await resposta.json()

        if (!resposta.ok) throw new Error(categoriasResposta.erro)
        montarLista(categoriasResposta)
    } catch (error) {
        mensagem.textContent = `Erro: ${error.message}`
    }
}

function montarLista(dados) {
    if (dados.length === 0) {
        lista.innerHTML = "<li>Nenhuma categoria cadastrada...</li>"
        return
    }

    lista.innerHTML = ""
    for (const categoria of dados) {
        const item = document.createElement("li")
        item.textContent = `${categoria.id_categoria} - ${categoria.descricao}`
        lista.appendChild(item)
    }
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault()
    mensagem.textContent = ""

    try {
        const resposta = await fetch("/api/categorias", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ descricao: campoDescricao.value })
        })
        const dados = await resposta.json()

        if (!resposta.ok) throw new Error(dados.erro)

        formulario.reset()
        mensagem.textContent = "Categoria cadastrada!"
        carregarCategorias()
    } catch (error) {
        mensagem.textContent = `Erro: ${error.message}`
    }
})

lista.innerHTML = "<li>Carregando...</li>"
carregarCategorias()
