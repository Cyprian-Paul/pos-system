import { useState, useRef, useEffect } from "react";
import api from "../lib/api.js";

export default function NewSale() {
  const [barcode, setBarcode] = useState("");
  const [cart, setCart] = useState([]);
  const [error, setError] = useState("");
  const [customer, setCustomer] = useState(null);
  const [customerSearch, setCustomerSearch] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [receipt, setReceipt] = useState(null);
  const scanRef = useRef(null);

  useEffect(() => {
    scanRef.current?.focus();
  }, []);

  // Step 5 and 6: Scan / Search Product, then Check Stock
  async function handleScan(e) {
    e.preventDefault();
    setError("");
    try {
      const { data: product } = await api.get(`/products/barcode/${barcode}`);
      if (!product.inStock) {
        setError(`${product.name} is out of stock. Notify cashier.`);
        setBarcode("");
        return;
      }
      addToCart(product);
      setBarcode("");
    } catch (err) {
      setError("Product not found. Try manual search or re-scan.");
      setBarcode("");
    }
    scanRef.current?.focus();
  }

  // Step 7: Add to Cart
  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  }

  function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setCart((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity } : i)));
  }

  function removeItem(productId) {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }

  // Step 9: Customer search
  async function searchCustomer() {
    if (!customerSearch) return;
    const { data } = await api.get(`/customers/search?q=${customerSearch}`);
    if (data.length > 0) setCustomer(data[0]);
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  // Step 10 to 14: Payment, Receipt, Update Inventory, Sales Report, Loyalty Points
  async function handleCheckout() {
    setError("");
    try {
      const shiftId = localStorage.getItem("shiftId");
      const { data } = await api.post("/sales/checkout", {
        shiftId,
        customerId: customer?.id,
        items: cart.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        discount: 0,
        paymentMethod,
      });
      setReceipt(data);
      setCart([]);
      setCustomer(null);
    } catch (err) {
      setError(err.response?.data?.error || "Payment failed. Retry or change payment method.");
    }
  }

  if (receipt) {
    return (
      <div className="min-h-screen bg-black/60 p-8 flex justify-center">
        <div className="bg-white p-6 rounded-lg shadow w-96">
          <h2 className="text-lg font-bold mb-4">Sale Completed</h2>
          <p>Sale ID: {receipt.id}</p>
          <p>Total: {receipt.total}</p>
          <p>Payment: {receipt.paymentMethod}</p>
          <button
            className="mt-4 w-full bg-blue-600 text-white rounded py-2"
            onClick={() => setReceipt(null)}
          >
            Next Customer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black/60 p-8">
      <h1 className="text-2xl font-bold mb-4 text-white">New Sale</h1>

      <form onSubmit={handleScan} className="mb-4">
        <input
          ref={scanRef}
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          placeholder="Scan or enter barcode"
          className="border rounded px-3 py-2 w-72"
        />
      </form>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <h2 className="font-semibold mb-2">Cart</h2>
        {cart.length === 0 && <p className="text-gray-500">No items yet. Scan a product to begin.</p>}
        {cart.map((item) => (
          <div key={item.productId} className="flex items-center justify-between border-b py-2">
            <span>{item.name}</span>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
              <span className="w-16 text-right">{(item.price * item.quantity).toFixed(2)}</span>
              <button onClick={() => removeItem(item.productId)} className="text-red-500">
                Remove
              </button>
            </div>
          </div>
        ))}
        <p className="text-right font-bold mt-2">Total: {total.toFixed(2)}</p>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <h2 className="font-semibold mb-2">Customer</h2>
        {customer ? (
          <p>{customer.name} (Loyalty points: {customer.loyaltyPoints})</p>
        ) : (
          <div className="flex gap-2">
            <input
              value={customerSearch}
              onChange={(e) => setCustomerSearch(e.target.value)}
              placeholder="Search customer by name or phone"
              className="border rounded px-3 py-2 flex-1"
            />
            <button onClick={searchCustomer} className="bg-gray-700 text-white rounded px-4">
              Search
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <h2 className="font-semibold mb-2">Payment Method</h2>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="cash">Cash</option>
          <option value="card">Credit / Debit Card</option>
          <option value="wallet">Wallet</option>
          <option value="qr">QR Payment</option>
        </select>
      </div>

      <button
        onClick={handleCheckout}
        disabled={cart.length === 0}
        className="bg-green-600 text-white rounded px-6 py-3 font-semibold disabled:opacity-50"
      >
        Complete Payment
      </button>
    </div>
  );
}
