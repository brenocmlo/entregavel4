function ehPrimo(n) {
    const passos = [];

    if (n < 2) {
        return {
            numero: n,
            passos: [`${n} é menor que 2, portanto não é primo`]
        };
    }

    if (n === 2) {
        return {
            numero: n,
            passos: [`2 é o único número primo par`]
        };
    }

    if (n % 2 === 0) {
        return {
            numero: n,
            passos: [`${n} é par e maior que 2, portanto não é primo`]
        };
    }

    passos.push(`Verificando divisibilidade de 3 até √${n} ≈ ${Math.floor(Math.sqrt(n))}`);

    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) {
            passos.push(`${n} ÷ ${i} = ${n / i} (divisível)`);
            return {
                numero: n,
                passos: [...passos, `${n} não é primo (divisível por ${i})`]
            };
        }
        passos.push(`${n} ÷ ${i} = ${(n / i).toFixed(2)} (não divisível)`);
    }

    return {
        numero: n,
        passos: [...passos, `${n} é primo`]
    };
}

module.exports = { ehPrimo };

if (require.main === module) {
    console.log(ehPrimo(17));
    console.log(ehPrimo(18));
}
