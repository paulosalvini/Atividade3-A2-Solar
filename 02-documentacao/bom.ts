/**
 * Representa um usuário do sistema de e-commerce.
 * Gerencia informações básicas e persistência de dados.
 */
class User {
  private readonly name: string;

  /**
   * @param name Nome completo do usuário para exibição em notas fiscais.
   */
  constructor(name: string) {
    this.name = name;
  }

  /**
   * Persiste os dados do usuário no banco de dados principal.
   * @throws {DatabaseError} Caso a conexão com o banco falhe.
   */
  async save(): Promise<void> {
    // A implementação real iria aqui
    console.log(`Usuário ${this.name} salvo com sucesso.`);
  }
}