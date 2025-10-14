function quickSort(arr) {
    const passos = [];
    const arrayOriginal = [...arr];

    function quickSortHelper(array, baixo, alto) {
        if (baixo < alto) {
            const indicePivo = particionar(array, baixo, alto);
            passos.push(`Particionado em torno do pivô ${array[indicePivo]} no índice ${indicePivo}`);
            quickSortHelper(array, baixo, indicePivo - 1);
            quickSortHelper(array, indicePivo + 1, alto);
        }
        return array;
    }

    function particionar(array, baixo, alto) {
        const pivo = array[alto];
        let i = baixo - 1;

        for (let j = baixo; j < alto; j++) {
            if (array[j] <= pivo) {
                i++;
                [array[i], array[j]] = [array[j], array[i]];
            }
        }
        [array[i + 1], array[alto]] = [array[alto], array[i + 1]];
        return i + 1;
    }

    passos.push(`Array original: [${arrayOriginal.join(', ')}]`);
    const arrayOrdenado = quickSortHelper([...arr], 0, arr.length - 1);
    passos.push(`Array ordenado: [${arrayOrdenado.join(', ')}]`);

    return {
        resultado: arrayOrdenado,
        passos
    };
}

module.exports = { quickSort };

if (require.main === module) {
    console.log(quickSort([64, 34, 25, 12, 22, 11, 90]));
    console.log(quickSort([3, 6, 8, 10, 1, 2, 1]));
}
