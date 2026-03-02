// código modular e reutilizável.
class DiscountCalculator {
  static applyStandardDiscount(price: number): number {
    const DISCOUNT_RATE = 0.1;
    return price * (1 - DISCOUNT_RATE);
  }
}

function processOrder(price: number, type: string) {
  const finalPrice = DiscountCalculator.applyStandardDiscount(price);
  console.log(`Pedido ${type}: R$ ${finalPrice.toFixed(2)}`);
}

processOrder(100, "local");
processOrder(200, "internacional");