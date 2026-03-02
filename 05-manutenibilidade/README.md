# 05 - Manutenibilidade

### Problema no código ruim:
- **Acoplamento Rígido:** Todas as lógicas (validação, persistência e notificação) estão dentro de um único método.
- **Risco de Regressão:** Qualquer alteração na forma de enviar e-mail exige mexer na classe que processa o pedido, aumentando a chance de criar novos bugs.

### Por que o código bom é melhor:
- **Responsabilidade Única (SRP):** Cada classe tem apenas uma função específica.
- **Fácil Manutenção:** Se precisarmos trocar o banco de dados por uma API externa, alteramos apenas a `DatabaseService`.
- **Código Testável:** Podemos testar a validação de forma isolada do envio de e-mail.

### O que foi aplicado:
- **SOLID (S - Single Responsibility Principle):** Divisão de tarefas complexas em componentes menores e focados.
- **Desacoplamento:** As classes colaboram entre si, mas não dependem das entranhas umas das outras.