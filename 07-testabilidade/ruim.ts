class EmailProvider {
  send() {
    // seira uma conexão com um servidor real
    console.log("Conectando ao servidor SMTP real...");
  }
}

class UserRegistration {
  register() {
    const email = new EmailProvider();
    email.send();
    console.log("Usuário registrado.");
  }
}

const reg = new UserRegistration();
reg.register();