class OrderValidator {
  isValid(order: any): boolean {
    return order.items.length > 0;
  }
}

class DatabaseService {
  save(order: any) {
    console.log("Pedido salvo com sucesso no banco.");
  }
}

class EmailNotification {
  send(email: string) {
    console.log(`E-mail de confirmação enviado para: ${email}`);
  }
}

class OrderManager {
  constructor(
    private validator: OrderValidator,
    private db: DatabaseService,
    private email: EmailNotification
  ) {}

  processOrder(order: any) {
    if (!this.validator.isValid(order)) return;
    
    this.db.save(order);
    this.email.send(order.email);
  }
}

const manager = new OrderManager(
  new OrderValidator(),
  new DatabaseService(),
  new EmailNotification()
);
manager.processOrder({ items: ["Notebook"], email: "aluno@is.com" });