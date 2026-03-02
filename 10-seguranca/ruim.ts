class UserRepository {
  async getUserByEmail(email: string) {
    const query = "SELECT * FROM users WHERE email = '" + email + "'";
    console.log(`Executando no banco: ${query}`);
  }
}

const repo = new UserRepository();
repo.getUserByEmail("admin@teste.com' OR '1'='1");