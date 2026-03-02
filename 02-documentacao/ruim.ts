// Classe de usuário
class User {
  name: string; // Nome do usuário

  constructor(n: string) {
    this.name = n; // Define o nome
  }

  // Função que salva
  save() {
    // Envia para o banco
    console.log("Salvando...");
  }
}