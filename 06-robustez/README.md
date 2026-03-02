# 06 - Robustez

### Problema no código ruim:
- **Falta de Validação:** O código aceita qualquer tipo de dado (`any`), o que causa resultados imprevisíveis como `NaN`.
- **Erro Lógico:** Divisões por zero no JavaScript retornam `Infinity`, o que pode causar bugs em cálculos financeiros ou estatísticos posteriores.

### Por que o código bom é melhor:
- **Defesa Antecipada:** Verifica se os dados são válidos antes de realizar a operação.
- **Tratamento de Exceções:** Utiliza o mecanismo de `throw` e `try/catch` para lidar com falhas de forma elegante, sem interromper a execução do programa.
- **Feedback Claro:** Retorna mensagens de erro que ajudam o desenvolvedor ou o usuário a entender o que aconteceu.

### O que foi aplicado:
- **Validation Clauses:** Checagem de tipos e valores nulos/inválidos.
- **Exception Handling:** Tratamento de erros estruturado.