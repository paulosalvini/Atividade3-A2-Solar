class SecureUserRepository {
  async getUserByEmail(email: string) {
    const query = "SELECT * FROM users WHERE email = ?";
    
    console.log(`Executando com segurança para o e-mail: ${email}`);
  }
}

const secureRepo = new SecureUserRepository();
secureRepo.getUserByEmail("usuario@seguro.com");