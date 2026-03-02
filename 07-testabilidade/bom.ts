interface IEmailService {
  send(): void;
}

class RealEmailService implements IEmailService {
  send() { console.log("Enviando e-mail real..."); }
}

class MockEmailService implements IEmailService {
  send() { console.log("[TESTE] E-mail simulado enviado com sucesso."); }
}

class UserRegistration {
  constructor(private emailService: IEmailService) {}

  register() {
    this.emailService.send();
    console.log("Usuário registrado.");
  }
}

const prodReg = new UserRegistration(new RealEmailService());
const testReg = new UserRegistration(new MockEmailService());
testReg.register();