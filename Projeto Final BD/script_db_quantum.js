require("dotenv").config({ quiet: true })

const DATABASE_URL = process.env.DATABASE_URL

if (!DATABASE_URL) {
    console.error("DATABASE_URL não encontrada. Crie o arquivo .env (veja o .env.example).")
    process.exit(1)
}

const host = new URL(DATABASE_URL).host

const neonHttpEndpoint = `https://${host}/sql`

async function executarQueryNeon(querySQL, parametros = []) {
    try {
        const resposta = await fetch(neonHttpEndpoint, {
            method: "post",
            headers: {
                "Neon-Connection-String": DATABASE_URL,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                query: querySQL,
                params: parametros
            })
        })

        if (!resposta.ok) {
            const erroTexto = await resposta.text()
            throw new Error(`Erro HTTP ${resposta.status}: ${erroTexto}`)
        }

        const dados = await resposta.json()
        return dados.rows
    } catch (error) {
        console.error("Falha ao se comunicar com o banco de dados:", error.message)
        return null
    }
}

module.exports = { executarQueryNeon }
