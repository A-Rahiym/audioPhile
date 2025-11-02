"use client";

import React, { useState } from "react";
import { useCart } from "@/context/cartContext";
import { OrderSummary } from "@/components/OrderSummary";
import { Input } from "@/components/ui/Input";
import { Radio } from "@/components/ui/Radio";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import OrderConfirmationModal from "@/components/OrderconfirmationModal";

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  zipCode: string;
  city: string;
  country: string;
  paymentMethod: "e-money" | "cash";
  eMoneyNumber: string;
  eMoneyPin: string;
}

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const SHIPPING_COST = 50;
  const VAT_RATE = 0.2;
  const vat = Math.round(totalPrice * VAT_RATE);
  const grandTotal = totalPrice + SHIPPING_COST + vat;
  const createOrder = useMutation(api.orders.createOrder);
  const [showConfirmation, setShowConfirmation] = React.useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    zipCode: "",
    city: "",
    country: "",
    paymentMethod: "e-money",
    eMoneyNumber: "",
    eMoneyPin: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // ✅ Validation schema rules
  const validationRules: Record<
    keyof FormData,
    { required?: boolean; pattern?: RegExp; message: string }
  > = {
    name: {
      required: true,
      pattern: /^[a-zA-Z\s]+$/,
      message: "Enter a valid name",
    },
    email: {
      required: true,
      pattern: /\S+@\S+\.\S+/,
      message: "Invalid email address",
    },
    phone: {
      required: true,
      pattern: /^[0-9+\-\s()]+$/,
      message: "Invalid phone number",
    },
    address: { required: true, message: "Address is required" },
    zipCode: { required: true, message: "ZIP code is required" },
    city: { required: true, message: "City is required" },
    country: { required: true, message: "Country is required" },
    eMoneyNumber: { required: true, message: "e-Money number required" },
    eMoneyPin: { required: true, message: "e-Money PIN required" },
    paymentMethod: { message: "" },
  };

  // ✅ Optimized validation
  const validate = () => {
    const newErrors: Record<string, string> = {};

    for (const field in validationRules) {
      const rule = validationRules[field as keyof FormData];
      const value = formData[field as keyof FormData];

      if (rule.required && !value?.toString().trim()) {
        newErrors[field] = rule.message;
        continue;
      }

      if (rule.pattern && value && !rule.pattern.test(value.toString())) {
        newErrors[field] = rule.message;
      }
    }

    // ❗ Ignore e-money fields when cash is selected
    if (formData.paymentMethod === "cash") {
      delete newErrors.eMoneyNumber;
      delete newErrors.eMoneyPin;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const firstErrorField = Object.keys(newErrors)[0];
      const el = document.querySelector(
        `input[name="${firstErrorField}"]`
      ) as HTMLInputElement | null;
      el?.focus();
      return false;
    }

    return true;
  };

  // Input handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // remove error as they type
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handlePaymentMethodChange = (method: "e-money" | "cash") => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));

    if (method === "cash") {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated.eMoneyNumber;
        delete updated.eMoneyPin;
        return updated;
      });
    }
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    console.log("ORDER DATA:", formData);
    alert("Order placed successfully! ✅");
    setShowConfirmation(true);
    // clearCart();
    try {
      // Validate form data
      if (!formData.name || !formData.email || !formData.phone) {
        alert("Please fill in all required fields");
        return;
      }

      const orderItems = cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      }));

      // Create order in Convex
      const result = await createOrder({
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: formData.address,
        shippingCity: formData.city,
        shippingZipCode: formData.zipCode,
        shippingCountry: formData.country,
        paymentMethod: formData.paymentMethod,
        items: orderItems,
        subtotal: totalPrice,
        shipping: SHIPPING_COST,
        vat: vat,
        grandTotal: grandTotal,
      });

      console.log("Sending email...");
      const emailResponse = await fetch(
        `${process.env.NEXT_PUBLIC_CONVEX_URL}/sendOrderEmail`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: result.orderId }),
        }
      );

      const emailResult = await emailResponse.json();
      console.log("Email response:", emailResult);

      if (!emailResponse.ok) {
        console.error("Email failed:", emailResult);
        // Don't fail the order, just log it
      }

      // Clear cart and show success
      clearCart();
      alert(`Order placed successfully! Order #${result.orderNumber}`);
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Failed to place order. Please try again.");
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => window.history.back()}
          className="text-gray-600 hover:text-orange-600 mb-8"
        >
          Go Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ✅ Checkout Form */}
          <div className="lg:col-span-2 bg-white rounded-lg p-8 text-black">
            <h1 className="text-3xl font-bold mb-8">CHECKOUT</h1>

            {/* Billing */}
            <h2 className="text-orange-600 text-sm font-bold mb-6 tracking-wider">
              BILLING DETAILS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                error={errors.name}
                placeholder="e.g. Alexei Ward"
              />
              <Input
                label="Email Address"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                error={errors.email}
                placeholder="e.g. johndoe@example.com"
              />
              <Input
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                error={errors.phone}
                placeholder="e.g. +1 202-555-0136"
              />
            </div>

            {/* Shipping */}
            <h2 className="text-orange-600 text-sm font-bold mt-12 mb-6 tracking-wider">
              SHIPPING INFO
            </h2>
            <Input
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              error={errors.address}
              placeholder="Enter your address"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <Input
                label="ZIP Code"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleInputChange}
                error={errors.zipCode}
                placeholder="Enter your ZIP code"
              />
              <Input
                label="City"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                error={errors.city}
                placeholder="Enter your city"
              />
            </div>
            <Input
              label="Country"
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              error={errors.country}
              placeholder="Enter your country"
            />

            {/* Payment */}
            <h2 className="text-orange-600 text-sm font-bold mt-12 mb-6 tracking-wider">
              PAYMENT DETAILS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <label className="font-bold text-sm">Payment Method</label>
              <div className="space-y-4">
                <Radio
                  name="paymentMethod"
                  value="e-money"
                  label="e-Money"
                  checked={formData.paymentMethod === "e-money"}
                  onChange={() => handlePaymentMethodChange("e-money")}
                />

                <Radio
                  name="paymentMethod"
                  value="cash"
                  label="Cash on Delivery"
                  checked={formData.paymentMethod === "cash"}
                  onChange={() => handlePaymentMethodChange("cash")}
                />
              </div>
            </div>

            {/* e-Money Fields */}
            {formData.paymentMethod === "e-money" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="e-Money Number"
                  name="eMoneyNumber"
                  value={formData.eMoneyNumber}
                  onChange={handleInputChange}
                  error={errors.eMoneyNumber}
                  placeholder="Enter your e-Money number"
                />
                <Input
                  label="e-Money PIN"
                  name="eMoneyPin"
                  value={formData.eMoneyPin}
                  onChange={handleInputChange}
                  error={errors.eMoneyPin}
                  placeholder="Enter your e-Money PIN"
                />
              </div>
            )}
          </div>

          {/* ✅ Order Summary */}
          <OrderSummary
            cart={cart}
            totalPrice={totalPrice}
            shipping={SHIPPING_COST}
            vat={vat}
            grandTotal={grandTotal}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
      {/* Order Confirmation Modal */}
      <OrderConfirmationModal
        isOpen={showConfirmation}
        // orderNumber={orderNumber}
        grandTotal={grandTotal}
        onClose={() => setShowConfirmation(false)}
      />
    </div>
  );
}
