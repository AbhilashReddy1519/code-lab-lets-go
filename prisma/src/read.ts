import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: "file:./db.sqlite",
});

const prisma = new PrismaClient({adapter});

async function main() {
	// 1. Find all products
	// const products = await prisma.product.findMany();
	// console.log(products);
	// 2. Find one product by ID
	// const product = await prisma.product.findUnique({
	//   where: {
	//     id: 7,
	//   }
	// });
	// // SELECT * FROM Product
	// // WHERE id = 2;
	// console.log(product);
	// 3. Find the first matching product
	// const product = await prisma.product.findFirst({
	//   where: {
	//     stock: {
	//       gt: 5,
	//     },
	//   },
	// });
	// // SELECT *
	// // FROM Product
	// // WHERE stock > 5
	// // LIMIT 1;
	// console.log(product);
	
  // 4. Filter products
  // Suppose we only want products costing more than ₹50,000.
  // const product = await prisma.product.findMany({
  //   where: {
  //     price: {
  //       gt: 50000
  //     }
  //   }
  // });
  // // SELECT *
  // // FROM Product
  // // WHERE price > 50000;
  // console.log(product);

  // 5. Multiple conditions
  // Find products:
  // price > ₹50,000
  // stock > 5
  // const product = await prisma.product.findMany({
  //   where:{
  //     stock: {
  //       gt:5
  //     }, 
  //     price: {
  //       gt: 50000
  //     }
  //   }
  // });

  // console.log(product);


  // 6. Select only required fields
  // Normally Prisma returns everything.
  // {
  //   id,
  //   name,
  //   price,
  //   stock
  // }
  // But maybe we only need the name.
  // const products = await prisma.product.findMany({
	// 	select: {
	// 		name: true,
	// 		price: true,
	// 	},
	// });
  // // SELECT name, price
  // // FROM Product;
	// console.log(products);

  // 7. Order products
  // const products = await prisma.product.findMany({
	// 	orderBy: {
	// 		price: "desc",
	// 	},
	// });
  // // SELECT *
  // // FROM Product
  // // ORDER BY price DESC;
	// console.log(products);

  // 8. Limit results
  // Top two expensive products.
  // const products = await prisma.product.findMany({
	// 	orderBy: {
	// 		price: "desc",
	// 	},
	// 	take: 2,
	// });
  // // SELECT *
  // // FROM Product
  // // ORDER BY price DESC
  // // LIMIT 2;
	// console.log(products);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  })