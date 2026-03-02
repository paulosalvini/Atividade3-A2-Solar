interface Product {
  price: number;
  quantity: number;
}

function calculateTotalOrderValue(products: Product[]): number {
  return products.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);
}

const shoppingCart: Product[] = [
  { price: 100, quantity: 2 },
  { price: 50, quantity: 1 },
];

const totalValue = calculateTotalOrderValue(shoppingCart);
console.log(`Total do carrinho: R$ ${totalValue}`);