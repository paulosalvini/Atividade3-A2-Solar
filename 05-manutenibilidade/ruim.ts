class OrderProcessor {
  process(order: any) {
    if (order.items.length === 0) {
      throw new Error("Pedido vazio");
    }

    console.log("Salvando no banco de dados...");

    console.log(`Enviando e-mail para ${order.email}...`);
  }
}

const processor = new OrderProcessor();
processor.process({ items: [1, 2], email: "user@test.com" });