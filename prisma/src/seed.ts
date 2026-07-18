import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
	url: "file:./db.sqlite",
});

const prisma = new PrismaClient({adapter});

async function main() {
	// Delete existing data (order matters because of foreign keys)
	await prisma.payment.deleteMany();
	await prisma.order.deleteMany();
	await prisma.product.deleteMany();
	await prisma.user.deleteMany();

	// Create one user
	const user = await prisma.user.create({
		data: {
      id: 1,
			name: "Abhilash",
		},
	});

	// Create products
	await prisma.product.createMany({
		data: [
			{
        id: 1,
				name: "MacBook Pro",
				price: 150000,
				stock: 5,
			},
			{
        id: 2,
				name: "iPhone 16",
				price: 80000,
				stock: 10,
			},
			{
        id: 3,
				name: "AirPods Pro",
				price: 25000,
				stock: 20,
			},
		],
	});

	console.log("Seed complete");
	console.log(user);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });