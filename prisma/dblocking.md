# PHASE 3 ⭐⭐⭐⭐⭐
# Database Locking

Now that we understand race conditions, the next step is learning how databases prevent them.

## Why Locking?

When multiple transactions try to read or modify the same data simultaneously, the database uses locks to maintain consistency and prevent race conditions.

---

## Topics

### 1. What is Database Locking?
- Why databases lock data
- Lock lifecycle
- Lock granularity

---

### 2. Row-Level Locking
- What is a row lock?
- When it is acquired
- PostgreSQL `SELECT ... FOR UPDATE`
- `FOR NO KEY UPDATE`
- `FOR SHARE`
- `FOR KEY SHARE`

Example:

```sql
SELECT *
FROM Product
WHERE id = 1
FOR UPDATE;
```

Use Cases:
- Inventory
- Wallet balance
- Bank transfers
- Seat booking

---

### 3. Table-Level Locking
- What is a table lock?
- Lock modes
- When databases lock entire tables
- Effects on concurrency

Example:

```sql
LOCK TABLE Product IN ACCESS EXCLUSIVE MODE;
```

Use Cases:
- Bulk updates
- Schema changes
- Maintenance

---

### 4. Shared Lock
- Multiple readers allowed
- Prevents conflicting writes
- Read consistency

Example:

```sql
SELECT *
FROM Product
WHERE id = 1
FOR SHARE;
```

---

### 5. Exclusive Lock
- Only one transaction can modify
- Blocks other writers
- May block readers depending on the lock type

Example:

```sql
SELECT *
FROM Product
WHERE id = 1
FOR UPDATE;
```

---

### 6. Lock Compatibility
- Which locks can coexist?
- Which locks block each other?

Understand:
- Shared vs Shared
- Shared vs Exclusive
- Exclusive vs Exclusive

---

### 7. Deadlocks
- What is a deadlock?
- Why it happens
- Detection
- Prevention strategies

---

### 8. SKIP LOCKED
- Job queues
- Background workers
- Parallel processing

Example:

```sql
SELECT *
FROM Job
WHERE status = 'PENDING'
LIMIT 1
FOR UPDATE SKIP LOCKED;
```

---

### 9. NOWAIT
- Fail immediately if a row is locked

Example:

```sql
SELECT *
FROM Product
WHERE id = 1
FOR UPDATE NOWAIT;
```

---

### 10. Practical Examples
- E-commerce inventory
- Bank transfer
- Payment processing
- Coupon redemption
- Ticket booking
- Background job workers

---

## Prisma

- Transactions (`$transaction`)
- Atomic updates
- Optimistic concurrency
- Raw SQL locking (`FOR UPDATE`, `SKIP LOCKED`)
- Best practices

---

## Outcome

After this phase, you'll be able to:
- Understand database locking
- Prevent race conditions
- Choose the right lock type
- Write concurrent-safe applications
- Build production-ready payment, inventory, and booking systems