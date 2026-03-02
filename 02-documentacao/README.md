# 02 - Documentação

### Problema no código ruim:
- Comentários redundantes que apenas repetem o que o código já diz (ex: `// Define o nome`).
- Poluição visual que dificulta a leitura do fluxo lógico.
- Não explica as regras de negócio ou possíveis erros (exceções).

### Por que o código bom é melhor:
- Utiliza o padrão **JSDoc**, que permite que ferramentas de desenvolvimento exibam ajuda contextual (IntelliSense).
- Os comentários explicam o propósito da classe e os parâmetros necessários.
- Documenta comportamentos importantes, como o retorno de uma `Promise` e possíveis erros.

### O que foi aplicado:
- **JSDoc:** Padronização de documentação de funções e classes.
- **Comentários de Propósito:** Foco em explicar a utilidade do componente no sistema, não a sintaxe da linguagem.