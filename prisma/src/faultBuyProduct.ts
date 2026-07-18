import prisma from "./client.js";

// crafts inconsistent database 
// Someone bought an iPhone.
// ↓
// Inventory decreased.
// ↓
// But...
// No order exists.
// No payment exists.
async function buyProduct(userId: number, productId: number) {
	console.log("Buying Product...");

	const product = await prisma.product.update({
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
	// Simulate a server crash
	throw new Error("Server crashed!");

	// Step 2
	const order = await prisma.order.create({
		data: {
			userId,
			productId,
		},
	});

  // Step 3
  await prisma.payment.create({
    data: {
      orderId: order.id,
      amount: product.price,
      status: "SUCCESS",
    },
  });
}

buyProduct(1, 2)
	.catch((err) => {
		console.error(err.message);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});

// Without a transaction:
// UPDATE Product
//         ↓
// COMMIT ✅
// CREATE Order
//         ↓
// COMMIT ✅
// CREATE Payment
//         ↓
// COMMIT ✅

// With a transaction:
// BEGIN TRANSACTION
// UPDATE Product
// CREATE Order
// CREATE Payment
// COMMIT

// If anything fails before that:
// BEGIN
// UPDATE Product
// 💥 Crash
// ROLLBACK