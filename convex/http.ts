import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

// Send order confirmation email
http.route({
  path: "/sendOrderEmail",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const body = await request.json();
      const { orderId } = body;
      
      console.log("Received request to send email for order:", orderId);
      
      // Get order details from database
      const order = await ctx.runQuery(api.orders.getOrder, { orderId });
      
      if (!order) {
        console.error("Order not found:", orderId);
        return new Response(
          JSON.stringify({ error: "Order not found" }), 
          { 
            status: 404,
            headers: { "Content-Type": "application/json" }
          }
        );
      }
      
      console.log("Sending email to:", order.customerEmail);
      
      // Call Resend API
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Audiophile <onboarding@resend.dev>",
          to: order.customerEmail,
          subject: `Order Confirmation - ${order.orderNumber}`,
          html: generateOrderEmailHTML(order),
        }),
      });
      
      const emailResult = await emailResponse.json();
      
      if (!emailResponse.ok) {
        console.error("Resend API error:", emailResult);
        return new Response(
          JSON.stringify({ error: "Failed to send email", details: emailResult }), 
          {
            status: 500,
            headers: { "Content-Type": "application/json" }
          }
        );
      }
      
      console.log("Email sent successfully:", emailResult);
      
      return new Response(
        JSON.stringify({ success: true, emailId: emailResult.id }), 
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
      
    } catch (error: any) {
      console.error("Error in sendOrderEmail handler:", error);
      return new Response(
        JSON.stringify({ error: error.message || "Internal server error" }), 
        {
          status: 500,
          headers: { "Content-Type": "application/json" }
        }
      );
    }
  }),
});

function generateOrderEmailHTML(order: any): string {
  const itemsHTML = order.items
    .map(
      (item: any) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
          <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">${item.name}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">x${item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">$${item.price.toLocaleString()}</td>
      </tr>
    `
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background-color: #121212; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px; text-transform: uppercase;">Audiophile</h1>
        </div>
        
        <div style="padding: 30px 20px;">
          <h2 style="color: #D87D4A; margin-bottom: 10px;">Thank you for your order, ${order.customerName}!</h2>
          <p style="color: #666; margin-bottom: 30px;">Your order has been confirmed and will be shipped soon.</p>
          
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h3 style="margin-top: 0; color: #333;">Order Details</h3>
            <p style="margin: 5px 0;"><strong>Order Number:</strong> ${order.orderNumber}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> ${order.customerEmail}</p>
            <p style="margin: 5px 0;"><strong>Payment Method:</strong> ${order.paymentMethod === 'e-money' ? 'e-Money' : 'Cash on Delivery'}</p>
          </div>
          
          <h3 style="margin-bottom: 15px;">Order Summary</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <thead>
              <tr style="background-color: #f9fafb;">
                <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e5e7eb;">Image</th>
                <th style="padding: 12px; text-align: left; border-bottom: 2px solid #e5e7eb;">Product</th>
                <th style="padding: 12px; text-align: center; border-bottom: 2px solid #e5e7eb;">Qty</th>
                <th style="padding: 12px; text-align: right; border-bottom: 2px solid #e5e7eb;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHTML}
            </tbody>
          </table>
          
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <table style="width: 100%;">
              <tr>
                <td>Subtotal:</td>
                <td style="text-align: right;">$${order.subtotal.toLocaleString()}</td>
              </tr>
              <tr>
                <td>Shipping:</td>
                <td style="text-align: right;">$${order.shipping}</td>
              </tr>
              <tr>
                <td>VAT (Included):</td>
                <td style="text-align: right;">$${order.vat.toLocaleString()}</td>
              </tr>
              <tr style="border-top: 2px solid #e5e7eb;">
                <td style="padding-top: 15px; font-size: 18px; font-weight: bold;">Grand Total:</td>
                <td style="padding-top: 15px; text-align: right; font-size: 18px; font-weight: bold; color: #D87D4A;">$${order.grandTotal.toLocaleString()}</td>
              </tr>
            </table>
          </div>
          
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h3 style="margin-top: 0;">Shipping Address</h3>
            <p style="margin: 5px 0;">${order.shippingAddress}</p>
            <p style="margin: 5px 0;">${order.shippingCity}, ${order.shippingZipCode}</p>
            <p style="margin: 5px 0;">${order.shippingCountry}</p>
          </div>
          
          <div style="text-align: center; color: #666;">
            <p>Need help with your order?</p>
            <p>Contact us at <a href="mailto:support@audiophile.com" style="color: #D87D4A;">support@audiophile.com</a></p>
          </div>
        </div>
        
        <div style="background-color: #f9fafb; padding: 20px; text-align: center; color: #666; font-size: 12px;">
          <p>© 2024 Audiophile. All rights reserved.</p>
        </div>
      </body>
    </html>
  `;
}
// IMPORTANT: This export is required!
export default http;