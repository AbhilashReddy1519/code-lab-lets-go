# Our system
---
- One user can place many orders.

- One order is for one product (to keep it simple).

- One order has one payment.

- One product can appear in many orders.

```bash
          User
            │
            │ 1
            │
            │ *
          Order
         /     \
        /       \
       *         1
 Product      Payment
```
- keeping this simple. Real Amazon has Order and OrderItem tables because one order can contain many products, but that complexity isn't needed to learn transactions.