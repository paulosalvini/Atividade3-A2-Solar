# 07 - Testabilidade

### Problema no código ruim:
- **Acoplamento Rígido:** A classe `UserRegistration` é responsável por criar sua própria dependência (`new EmailProvider`).
- **Impossibilidade de Mock:** Não há como testar o registro de usuário sem disparar um e-mail real ou depender de um servidor externo.

### Por que o código bom é melhor:
- **Injeção de Dependência (DI):** A classe recebe o serviço de e-mail pronto através do construtor.
- **Uso de Interfaces:** O código depende de uma abstração (`IEmailService`), não de uma implementação concreta.
- **Fácil Isolamento:** Durante os testes unitários, podemos substituir o serviço real por um `Mock`, garantindo que o teste seja rápido, seguro e independente de fatores externos.

### O que foi aplicado:
- **Inversão de Dependência (D do SOLID):** Depender de abstrações e não de implementações.
- **Injeção de Dependência:** Técnica que permite injetar objetos em outros objetos.