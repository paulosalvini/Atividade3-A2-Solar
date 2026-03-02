# 01 - Legibilidade

### Problema no código ruim:
- O nome da função `calc` e das variáveis `p`, `t`, `v` e `q` são genéricos e não explicam o contexto do negócio.
- O uso do tipo `any` anula as vantagens do TypeScript.
- A lógica está em um loop `for` manual, que é mais propenso a erros de leitura.

### Por que o código bom é melhor:
- Utilizamos uma `interface` para definir a estrutura do objeto `Product`.
- Nomes como `calculateTotalOrderValue` e `shoppingCart` deixam claro que estamos lidando com um carrinho de compras.
- O método `reduce` torna a intenção do código (acumular um valor) muito mais óbvia.

### O que foi aplicado:
- **Nomes Significativos:** Variáveis e funções que revelam sua intenção.
- **Tipagem Clara:** Uso de interfaces para documentar a estrutura dos dados.
- **Abstrações Modernas:** Uso de métodos de array para clareza lógica.