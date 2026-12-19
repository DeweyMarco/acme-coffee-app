# Acme Coffee API (stub)

Placeholder for the orders service. Nothing runs here.

The orders service will accept a `giftCard` flag in a future release.

## Shipping rules

Shipping rules live in [`src/shippingConfig.ts`](./src/shippingConfig.ts).

- **Express overnight delivery:** 1 business day for orders placed before **12 PM PT**. Orders placed after 12 PM PT ship with the next express run.
- This cutoff was previously 2 PM PT.
