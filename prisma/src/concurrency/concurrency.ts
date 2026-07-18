import prisma from "../client.js";

async function buyProductSafely(userId: number, productId: number) {
  return prisma.$transaction(async (tx) => {
    const result = await tx.product.updateMany({
      where: {
        id: productId,
        stock: {
          gt: 0,
        },
      },
      data: {
        stock: {
          decrement: 1,
        },
      },
    });

    if (result.count === 0) {
      throw new Error("Out of stock");
    }

    const product = await tx.product.findUniqueOrThrow({
      where: { id: productId },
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

    console.log(`Safe purchase completed for product ${productId}`);
  });
}

async function main() {
  const product = await prisma.product.findFirst();

  if (!product) {
    throw new Error("No product found. Seed the database first.");
  }

  await buyProductSafely(1, product.id);
}

main()
  .catch((error) => {
    console.error(error.message);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

// This version is safer because the database checks stock > 0
// at the same moment it decrements the value.
// That prevents overselling during concurrent requests.