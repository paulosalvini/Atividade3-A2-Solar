function safeDivide(a: number, b: number): number {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error("Os argumentos devem ser números.");
  }

  if (b === 0) {
    throw new Error("Divisão por zero não é permitida.");
  }

  return a / b;
}

try {
  const result = safeDivide(10, 0);
  console.log(result);
} catch (error: any) {
  console.error(`Erro na operação: ${error.message}`);
}