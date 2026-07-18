import prisma from "../client.js";

async function buyProductWithForUpdate(userId: number, productId: number) {
	return prisma.$transaction(async (tx) => {
		const products = await tx.$queryRaw<
			{
				id: number;
				name: string;
				price: number;
				stock: number;
			}[]
		>`
      SELECT *
      FROM "Product"
      WHERE id = ${productId}
      FOR UPDATE
    `;

		const product = products[0];

		if (!product) {
			throw new Error("Product not found");
		}

		if (product.stock <= 0) {
			throw new Error("Out of stock");
		}

		await tx.product.update({
			where: { id: product.id },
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

		console.log("Purchase completed using FOR UPDATE");
	});
}

// BEGIN;

// SELECT *
// FROM "Product"
// WHERE id = 1
// FOR UPDATE;

// UPDATE "Product"
// SET stock = stock - 1
// WHERE id = 1;

// COMMIT;