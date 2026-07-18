import prisma from "../client.js";

async function processNextOrder() {
	return prisma.$transaction(async (tx) => {
		const orders = await tx.$queryRaw<
			{
				id: number;
				userId: number;
				productId: number;
			}[]
		>`
      SELECT *
      FROM "Order"
      WHERE status = 'PENDING'
      ORDER BY id
      LIMIT 1
      FOR UPDATE SKIP LOCKED
    `;

		const order = orders[0];

		if (!order) {
			console.log("No pending orders");
			return;
		}

		await tx.order.update({
			where: {
				id: order.id,
			},
			data: {
				status: "PROCESSING",
			},
		});

		console.log(`Processing order ${order.id}`);
	});
}


// BEGIN;

// SELECT *
// FROM "Order"
// WHERE status = 'PENDING'
// ORDER BY id
// LIMIT 1
// FOR UPDATE SKIP LOCKED;

// UPDATE "Order"
// SET status = 'PROCESSING'
// WHERE id = ?;

// COMMIT;