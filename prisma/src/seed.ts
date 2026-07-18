import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
	url: "file:./db.sqlite",
});

const prisma = new PrismaClient({adapter});

async function main() {
  await prisma.product.create({
    data: {
      name: "MacBook Pro",
      price: 150000,
      stock: 5,
    }
  });
  await prisma.product.create({
    data: {
      name: "IPhone 16",
      price: 80000,
      stock: 10,
    }
  });
  await prisma.product.create({
    data: {
      name: "AirPods Pro",
      price: 30000,
      stock: 20,
    }
  });

  console.log("Products inserted Successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });