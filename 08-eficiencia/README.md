# 08 - Eficiência

### Problema no código ruim:
- **Processamento Inútil:** O loop continua rodando mesmo após encontrar o que procurava.
- **Complexidade de Tempo:** Em grandes volumes de dados, uma busca linear em um array é muito mais lenta do que em estruturas otimizadas.

### Por que o código bom é melhor:
- **Estruturas de Dados Corretas:** O uso de um `Set` transforma uma busca que poderia levar tempo proporcional ao tamanho da lista (O(n)) em uma busca instantânea (O(1)).
- **Early Exit:** O uso de métodos como `.find()` ou interrupções de loop economiza ciclos de CPU ao parar a execução assim que o resultado é obtido.

### O que foi aplicado:
- **Otimização de Algoritmos:** Escolha de métodos que minimizam o esforço computacional.
- **Uso de Set:** Aproveitamento de estruturas de dados nativas para performance de busca.