# What changed

- Replaced the placeholder text in the concurrency examples with runnable Prisma code.
- Added a faulty stock-check flow that demonstrates a race condition.
- Added a safer flow that decrements stock inside a single atomic database update.
- Kept the examples focused on the learning goal: transaction safety vs. concurrent update safety.

## Important note

The safe example uses `updateMany` with `stock: { gt: 0 }` so the database prevents overselling even when two requests arrive at the same time.
