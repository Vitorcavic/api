export async function jsonBodyHandler(request, response) {
    const buffers = []

    // Coleta os chunks de dados da requisição.
    for await (const chunk of request) {
        buffers.push(chunk)
    }

    try {
        // Concatena os chuncks e converte para string. Em seguida, converte a string para json.
        request.body = JSON.parse(Buffer.concat(buffers).toString())
    } catch (error) {
        request.body = null
    }

    // Define o header de resposta como json.
    response.setHeader("Content-Type", "application/json")
}