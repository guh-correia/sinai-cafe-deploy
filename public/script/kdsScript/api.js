const url = "/api/";

function finalizarPedido(id) {
    const pedidoId = { id: id };

    return fetch(`${url}pedido`, {
        method: "PATCH",
        body: JSON.stringify(pedidoId),
        headers: {
            "Content-Type": "application/json"
        },
    });
}

async function getPedido() {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Erro ao buscar pedidos: ${response.status}`);
    }

    const data = await response.json();
    return data;
}

async function dbTest() {
    const response = await fetch(`${url}pedidos`);

    if (!response.ok) {
        throw new Error(`Erro ao testar banco: ${response.status}`);
    }

    const data = await response.json();
    console.log("bd data: ", data);
    return data;
}

export { finalizarPedido, getPedido, dbTest };