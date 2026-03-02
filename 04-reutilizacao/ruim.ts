// código duplicado e muito acoplado.
function processLocalOrder(price: number) {
  const finalPrice = price - (price * 0.1); // Desconto de 10%
  console.log(`Pedido local: R$ ${finalPrice}`);
}

function processInternationalOrder(price: number) {
  const finalPrice = price - (price * 0.1); // Desconto de 10% (repetido)
  console.log(`Pedido internacional: R$ ${finalPrice}`);
}

processLocalOrder(100);
processInternationalOrder(200);