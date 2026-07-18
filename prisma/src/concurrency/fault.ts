import prisma from "../client.js";

async function buyProductWithRaceCondition(userId: number, productId: number) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUniqueOrThrow({
      where: { id: productId },
    });

    if (product.stock <= 0) {
      throw new Error("Out of stock");
    }

    await tx.product.update({
      where: { id: productId },
      data: {
        stock: {
          decrement: 1,
        },
      },
    });

    const order = await tx.order.create({
      data: {
        userId,
        productId,
      },
    });

    await tx.payment.create({
      data: {
        orderId: order.id,
        amount: product.price,
        status: "SUCCESS",
      },
    });

    console.log(`Unsafe purchase completed for product ${productId}`);
  });
}

async function main() {
  const product = await prisma.product.findFirst();

  if (!product) {
    throw new Error("No product found. Seed the database first.");
  }

  await buyProductWithRaceCondition(1, product.id);
}

main()
  .catch((error) => {
    console.error(error.message);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

// This example shows the classic race condition:
// 1. Read stock
// 2. Check stock
// 3. Update stock
// Two requests can both pass step 2 before either updates the row.