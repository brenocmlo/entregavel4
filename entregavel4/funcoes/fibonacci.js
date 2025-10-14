function gerarFibonacci(n) {
    const passos = [];

    if (n < 2) {
        return {
            resultado: [],
            passos: [`N deve ser maior que 1`]
        };
    }

    const sequencia = [0, 1];
    passos.push(`F(0) = 0, F(1) = 1`);

    for (let i = 2; i < n; i++) {
        const proximo = sequencia[i - 1] + sequencia[i - 2];
        sequencia.push(proximo);
        passos.push(`F(${i}) = F(${i - 1}) + F(${i - 2}) = ${sequencia[i - 1]} + ${sequencia[i - 2]} = ${proximo}`);
    }

    return {
        resultado: sequencia,
        passos
    };
}

module.exports = { gerarFibonacci };

if (require.main === module) {
    console.log(gerarFibonacci(8));
    console.log(gerarFibonacci(10));
}
