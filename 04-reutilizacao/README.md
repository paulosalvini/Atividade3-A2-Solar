# 04 - Reutilização

### Problema no código ruim:
- **Duplicação de Lógica:** O cálculo do desconto de 10% está escrito manualmente em duas funções diferentes.
- **Dificuldade de Manutenção:** Se o desconto mudar para 15%, o desenvolvedor precisa lembrar de atualizar todos os pontos do sistema.

### Por que o código bom é melhor:
- **Centralização:** A regra de negócio (desconto) está em um único lugar (`DiscountCalculator`).
- **Escalabilidade:** Se novos tipos de pedidos forem criados, basta chamar a função existente.
- **Redução de Erros:** Menor chance de esquecer de atualizar uma parte do código.

### O que foi aplicado:
- **Princípio DRY (Don't Repeat Yourself):** Evitar a repetição de lógica de negócio.
- **Modularização:** Criação de uma classe utilitária responsável por uma tarefa específica.