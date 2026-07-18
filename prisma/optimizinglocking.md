# PHASE 5 ⭐⭐⭐⭐⭐
# Optimistic Locking

Instead of locking rows, Optimistic Locking assumes conflicts are **rare**.

Multiple users are allowed to read the same data concurrently.

Before updating, the database verifies that the data hasn't changed since it was read.

If it has changed, the update fails and the application can retry or notify the user.

This approach is commonly used in:
- E-commerce
- Banking
- Inventory systems
- Collaborative editing
- REST APIs
- Microservices

---

## Why Optimistic Locking?

Imagine two users editing the same product.

```
Product
--------------------
Stock: 10
Version: 1
```

User A reads:

```
Stock = 10
Version = 1
```

User B reads:

```
Stock = 10
Version = 1
```

User A updates first.

```
Stock = 9
Version = 2
```

User B now tries to update.

Database checks:

```
WHERE version = 1
```

No row matches.

Update fails.

Conflict detected.

---

# Topic 1
## Version Number

Schema

```prisma
model Product {
  id        Int      @id @default(autoincrement())
  name      String
  stock     Int
  version   Int      @default(1)
}
```

Read

```ts
const product = await prisma.product.findUniqueOrThrow({
  where: {
    id: 1,
  },
});
```

Update

```ts
const result = await prisma.product.updateMany({
  where: {
    id: product.id,
    version: product.version,
  },
  data: {
    stock: {
      decrement: 1,
    },
    version: {
      increment: 1,
    },
  },
});

if (result.count === 0) {
  throw new Error("Conflict detected");
}
```

---

# Topic 2
## Conflict Detection

```ts
async function buyProduct(productId: number) {
  const product = await prisma.product.findUniqueOrThrow({
    where: {
      id: productId,
    },
  });

  const updated = await prisma.product.updateMany({
    where: {
      id: product.id,
      version: product.version,
      stock: {
        gt: 0,
      },
    },
    data: {
      stock: {
        decrement: 1,
      },
      version: {
        increment: 1,
      },
    },
  });

  if (updated.count === 0) {
    throw new Error("Another transaction modified this product.");
  }

  console.log("Purchase successful");
}
```

---

# Topic 3
## Retry Strategy

Sometimes another user updates first.

Instead of failing immediately, retry.

```ts
async function buyProductWithRetry(productId: number) {

  const MAX_RETRIES = 3;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {

    const product = await prisma.product.findUniqueOrThrow({
      where: {
        id: productId,
      },
    });

    const updated = await prisma.product.updateMany({
      where: {
        id: product.id,
        version: product.version,
        stock: {
          gt: 0,
        },
      },
      data: {
        stock: {
          decrement: 1,
        },
        version: {
          increment: 1,
        },
      },
    });

    if (updated.count === 1) {
      console.log("Purchase successful");
      return;
    }

    console.log(`Retry ${attempt}`);
  }

  throw new Error("Could not complete purchase.");
}
```

---

# Topic 4
## Compare Optimistic vs Pessimistic Locking

### Optimistic Locking

✔ No database locks

✔ High concurrency

✔ Better performance

✔ Retry on conflict

Example

```ts
WHERE version = 5
```

---

### Pessimistic Locking

✔ Locks rows

✔ Prevents conflicts immediately

✔ Other transactions wait

Example

```sql
SELECT *
FROM Product
WHERE id = 1
FOR UPDATE;
```

---

# Real-world Example

Inventory

```
Stock = 5
Version = 8
```

Customer A

```
Reads Version = 8
```

Customer B

```
Reads Version = 8
```

Customer A

```
Update succeeds

Version → 9
```

Customer B

```
WHERE version = 8

0 rows updated

Conflict detected
```

No overselling occurs.

---

# Interview Questions

### Why use Optimistic Locking?

- High concurrency
- Avoids long-lived locks
- Better scalability
- Suitable when conflicts are infrequent

---

### When should you use it?

- Product inventory
- User profile editing
- Shopping carts
- Collaborative editing
- Financial systems
- REST APIs

---

### When should you avoid it?

- Very high write contention
- Ticket booking
- Flash sales
- Banking transfers requiring strict serialization

Use pessimistic locking (`SELECT ... FOR UPDATE`) instead.

---

# Key Takeaways

- Optimistic Locking does **not** lock rows.
- Uses a **version number** (or timestamp) to detect changes.
- Update succeeds only if the version matches.
- On conflict, retry or notify the user.
- Provides excellent scalability for applications with many reads and relatively few conflicting writes.