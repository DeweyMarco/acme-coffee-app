// Shipping rules for Acme Coffee orders.
// Product change: the express overnight order cutoff moved from 2 PM PT to 12 PM PT
// so the carrier can guarantee next-business-day delivery.

export const shippingConfig = {
  standard: {
    regions: {
      US: "2 to 4 business days",
      CA: "4 to 7 business days",
      GB: "3 to 5 business days",
      EU: "4 to 6 business days",
      AU: "5 to 8 business days",
    },
  },
  expressOvernight: {
    deliveryTime: "1 business day",
    // Previously "2 PM PT".
    orderCutoff: "12 PM PT",
  },
} as const;
