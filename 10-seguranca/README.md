# 10 - Segurança

### Problema no código ruim:
- **SQL Injection:** A concatenação direta de entradas do usuário na string SQL permite que atacantes injetem comandos maliciosos.
- **Vulnerabilidade de Dados:** Um usuário mal-intencionado poderia deletar tabelas ou extrair senhas apenas manipulando o campo de texto.

### Por que o código bom é melhor:
- **Prepared Statements:** O uso de placeholders (`?`) garante que o banco de dados trate a entrada do usuário estritamente como um valor, e não como código executável.
- **Sanitização:** A biblioteca de banco de dados automaticamente limpa caracteres perigosos antes de processar a consulta.

### O que foi aplicado:
- **Parametrização de Consultas:** Separação entre a lógica do comando SQL e os dados fornecidos pelo usuário.
- **Princípio da Defesa em Profundidade:** Garantir que, mesmo que um input passe pela validação inicial, ele não consiga corromper a camada de persistência.