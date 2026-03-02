function processAllData(data: any[]) {
  const processed = data.map(item => item.value * 2);
  console.log("Processamento concluído.");
  return processed;
}

const bigData = Array(1000000).fill({ value: 10 });
processAllData(bigData);