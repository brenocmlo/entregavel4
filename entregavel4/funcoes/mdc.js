
function calcularMDC(a, b) {
    const inicio = performance.now();
    let operacoes = 0;
    const passos = [];
    let originalA = a;
    let originalB = b;

    passos.push(`Encontrando MDC(${originalA}, ${originalB}) usando algoritmo euclidiano`);

    while (b !== 0) {
        operacoes++;
        const resto = a % b;
        passos.push(`MDC(${a}, ${b}) → ${a} = ${b} × ${Math.floor(a / b)} + ${resto}`);
        a = b;
        b = resto;
    }

    const fim = performance.now();
    return {
        resultado: a,
        passos: [...passos, `MDC(${originalA}, ${originalB}) = ${a}`],
        tempoExecucao: fim - inicio,
        operacoes
    };
}

module.exports = { calcularMDC };

if (require.main === module) {
    console.log(calcularMDC(48, 18));
    console.log(calcularMDC(56, 42));
}
