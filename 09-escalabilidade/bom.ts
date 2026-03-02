function* dataGenerator(count: number) {
  for (let i = 0; i < count; i++) {
    yield { value: 10 };
  }
}

function processDataScalable(generator: Generator<{ value: number }>) {
  let count = 0;
  for (const item of generator) {
    const processed = item.value * 2;
    count++;
  }
  console.log(`Processados ${count} itens de forma escalável.`);
}

const scalableData = dataGenerator(1000000);
processDataScalable(scalableData);