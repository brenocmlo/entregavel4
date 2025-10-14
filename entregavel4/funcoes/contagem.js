
function contarNoIntervalo(conjuntoDados, inicio, fim) {
    const inicioPerformance = performance.now();
    let operacoes = 0;
    const passos = [];
    const noIntervalo = [];
    const detalhamento = [];

    passos.push(`Contando valores no intervalo ${inicio} ≤ x ≤ ${fim}`);
    passos.push(`Conjunto de dados: [${conjuntoDados.join(', ')}]`);

    for (const valor of conjuntoDados) {
        operacoes++;
        const estaNoIntervalo = valor >= inicio && valor <= fim;
        detalhamento.push({ valor, noIntervalo: estaNoIntervalo });
        
        if (estaNoIntervalo) {
            noIntervalo.push(valor);
            passos.push(`✓ ${valor} está no intervalo`);
        } else {
            passos.push(`✗ ${valor} está ${valor < inicio ? 'abaixo' : 'acima'} do intervalo`);
        }
    }

    const fimTempo = performance.now();
    return {
        resultado: {
            contagem: noIntervalo.length,
            valoresNoIntervalo: noIntervalo,
            detalhamento
        },
        passos: [...passos, `Contagem total: ${noIntervalo.length}`],
       
    };
}

module.exports = { contarNoIntervalo };

if (require.main === module) {
    console.log(contarNoIntervalo([1, 5, 3, 8, 2, 9, 4], 3, 7));
    console.log(contarNoIntervalo([10, 15, 20, 25, 30], 18, 28));
}
