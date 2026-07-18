import prisma from "./client.js";

async function buyProduct(userId: number, productId: number) {
  await prisma.$transaction(async (tx) => {
		console.log("Transaction Started...");

		// Step 1: Reduce stock
		const product = await tx.product.update({
			where: {
				id: productId,
			},
			data: {
				stock: {
					decrement: 1,
				},
			},
		});

    console.log("Stock updated:", product.stock);

		// Simulate crash
		throw new Error("Server crashed!");

		// Step 2: Create order
		const order = await tx.order.create({
			data: {
				userId,
				productId,
			},
		});

		// Step 3: Create payment
		await tx.payment.create({
			data: {
				orderId: order.id,
				amount: product.price,
				status: "SUCCESS",
			},
		});
	});
}


buyProduct(1, 2)
	.catch((err) => {
		console.error(err.message);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});

// This is Atomicity 
// Atomicity means:
// A transaction is treated as a single indivisible unit. Either all operations succeed, 
// or none of them are applied.
// Our three operations:
// Decrease Stock
// +
// Create Order
// +
// Create Payment
// are now one atomic unit.