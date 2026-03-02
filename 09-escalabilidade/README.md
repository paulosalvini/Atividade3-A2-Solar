# 09 - Escalabilidade

### Problema no código ruim:
- **Gargalo de Memória:** Tentar carregar arrays gigantes na memória RAM causa o erro `JavaScript heap out of memory`.
- **Inflexibilidade:** O sistema funciona bem com poucos dados, mas "quebra" assim que o volume aumenta (falta de escalabilidade vertical).

### Por que o código bom é melhor:
- **Lazy Evaluation (Processamento Sob Demanda):** O uso de `Generators` permite iterar sobre grandes volumes de dados sem nunca carregar tudo simultaneamente.
- **Consumo de Memória Constante:** O custo computacional de memória permanece o mesmo, independentemente do tamanho da entrada.

### O que foi aplicado:
- **Iterators/Generators:** Padrão de projeto que permite lidar com fluxos de dados (streams) de forma eficiente.
- **Eficiência de Recursos:** Preparação do sistema para crescer em volume de dados sem exigir hardware infinitamente potente.