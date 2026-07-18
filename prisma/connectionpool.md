# PHASE 9 ⭐⭐⭐⭐
# Connection Pooling

## Problem

Imagine your application has **1000 users** making requests at the same time.

Should your server open **1000 database connections?**

**No.**

Opening a database connection is expensive.

It takes time and memory.

Databases also have a maximum number of concurrent connections.

Example:

```
PostgreSQL

Maximum Connections = 100

Incoming Users = 1000
```

If every request creates its own connection:

```
1000 Requests
      │
      ▼
1000 Database Connections ❌
```

Database becomes overloaded.

Many users receive:

```
Too many connections
```

---

# What is Connection Pooling?

A connection pool is a collection of reusable database connections.

Instead of creating a new connection for every request:

```
Request 1 ─┐
Request 2 ─┤
Request 3 ─┤
Request 4 ─┤
           ▼
      Connection Pool
      ┌────────────┐
      │ Conn 1     │
      │ Conn 2     │
      │ Conn 3     │
      │ Conn 4     │
      │ Conn 5     │
      └────────────┘
           │
           ▼
       PostgreSQL
```

Requests borrow a connection.

When finished:

```
Connection returned to pool.
```

Next request reuses it.

---

# Benefits

✅ Faster

✅ Lower memory usage

✅ Less CPU

✅ Fewer TCP handshakes

✅ Prevents opening thousands of connections

---

# Without Pool

```
Request

↓

Create Connection

↓

Execute Query

↓

Close Connection
```

Every request repeats this process.

Very expensive.

---

# With Pool

```
Request

↓

Get Existing Connection

↓

Execute Query

↓

Return Connection
```

Much faster.

---

# Prisma

Prisma automatically uses connection pooling when using PostgreSQL, MySQL, SQL Server, etc.

Example

```ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma;
```

Create **one** PrismaClient.

Reuse it everywhere.

---

# ❌ Wrong Example

Never do this.

```ts
import { PrismaClient } from "@prisma/client";

async function getProducts() {

    const prisma = new PrismaClient();

    return prisma.product.findMany();
}
```

Every request creates another pool.

This can exhaust database connections.

---

# ✅ Correct Example

client.ts

```ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma;
```

products.ts

```ts
import prisma from "./client.js";

async function getProducts() {
    return prisma.product.findMany();
}
```

Same PrismaClient.

Same connection pool.

---

# Real Example

Express

```ts
import express from "express";
import prisma from "./client.js";

const app = express();

app.get("/products", async (req, res) => {

    const products = await prisma.product.findMany();

    res.json(products);

});

app.listen(3000);
```

1000 requests

↓

All use the same PrismaClient.

↓

Prisma Pool

↓

Database

---

# PostgreSQL Pool (Without Prisma)

Node PostgreSQL driver

Install

```bash
npm install pg
```

Create Pool

```ts
import { Pool } from "pg";

const pool = new Pool({
    host: "localhost",
    port: 5432,
    database: "shop",
    user: "postgres",
    password: "password",

    max: 10,
});
```

Use

```ts
const result = await pool.query(
    "SELECT * FROM Product"
);

console.log(result.rows);
```

Connections are reused.

---

# Example

Pool Size = 5

Incoming Requests

```
Request 1

↓

Connection 1
```

```
Request 2

↓

Connection 2
```

```
Request 3

↓

Connection 3
```

```
Request 4

↓

Connection 4
```

```
Request 5

↓

Connection 5
```

```
Request 6

↓

Wait...
```

As soon as Connection 2 finishes:

```
Connection 2

↓

Returned

↓

Request 6 gets Connection 2
```

No new connection is created.

---

# Pool Configuration

```ts
const pool = new Pool({

    max: 20,

    idleTimeoutMillis: 30000,

    connectionTimeoutMillis: 5000,

});
```

### max

Maximum simultaneous database connections.

### idleTimeoutMillis

Close idle connections after this time.

### connectionTimeoutMillis

How long to wait before failing.

---

# Best Practices

✅ One PrismaClient per application

✅ Reuse connections

✅ Close client only when application exits

✅ Use transactions only when needed

❌ Don't create PrismaClient inside every request

❌ Don't manually connect/disconnect every query

---

# Interview Questions

### Why use Connection Pooling?

Creating database connections is expensive.

Pooling reuses existing connections, improving performance and reducing resource usage.

---

### Why shouldn't we create PrismaClient for every request?

Each PrismaClient manages its own pool.

Creating many clients creates many pools, wastes resources, and can exhaust the database's connection limit.

---

### What happens when the pool is full?

New requests wait until a connection becomes available.

If they wait longer than the configured timeout, the request fails with a timeout error.

---

# Key Takeaways

- Database connections are expensive.
- Reuse connections with a pool.
- Prisma automatically pools connections.
- Create only one PrismaClient instance.
- Pooling improves performance and scalability.