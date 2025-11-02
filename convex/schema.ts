import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  orders: defineTable({
    // Order ID (auto-generated)
    orderNumber: v.string(),
    
    // Customer Details
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.string(),
    
    // Shipping Details
    shippingAddress: v.string(),
    shippingCity: v.string(),
    shippingZipCode: v.string(),
    shippingCountry: v.string(),
    
    // Payment Details
    paymentMethod: v.string(), // "e-money" or "cash"
    
    // Items
    items: v.array(
      v.object({
        id: v.string(),
        name: v.string(),
        price: v.number(),
        quantity: v.number(),
        image: v.string(),
      })
    ),
    
    // Totals
    subtotal: v.number(),
    shipping: v.number(),
    vat: v.number(),
    grandTotal: v.number(),
    
    // Order Status
    status: v.string(), // "pending", "processing", "shipped", "delivered"
    
    // Timestamp (auto-added by Convex)
  })
    .index("by_email", ["customerEmail"])
    .index("by_order_number", ["orderNumber"]),
});