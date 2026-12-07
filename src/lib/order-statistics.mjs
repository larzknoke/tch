export function getOrderStatistics(orders) {
  const products = new Map();
  let itemsTotalCents = 0;
  let ordersTotalCents = 0;

  for (const order of orders) {
    ordersTotalCents += Math.round(Number(order.total) * 100);

    for (const item of order.items) {
      const amountCents = Math.round(Number(item.price) * 100) * item.quantity;
      if (!products.has(item.productId)) {
        products.set(item.productId, {
          productId: item.productId,
          name: item.product.name,
          quantity: 0,
          amountCents: 0,
          sizes: new Map(),
        });
      }

      const product = products.get(item.productId);
      product.quantity += item.quantity;
      product.amountCents += amountCents;

      const size = item.variant?.size?.trim();
      if (size || item.product.hasVariants) {
        const label = size || "Größe fehlt";
        product.sizes.set(label, (product.sizes.get(label) || 0) + item.quantity);
      }

      itemsTotalCents += amountCents;
    }
  }

  return {
    products: Array.from(products.values())
      .map((product) => ({
        ...product,
        sizes: Array.from(product.sizes, ([size, quantity]) => ({
          size,
          quantity,
        })),
      }))
      .sort((a, b) => a.name.localeCompare(b.name, "de")),
    itemsTotalCents,
    ordersTotalCents,
  };
}
