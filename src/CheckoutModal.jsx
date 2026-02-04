import { useState } from "react";
import Receipt from "./Receipt.jsx";

const CheckoutModal = ({ cart, closeModal, clearCart, discount, taxRate }) => {
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [cashReceived, setCashReceived] = useState(0);
  const [transactionId, setTransactionId] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = subtotal * discount;
  const taxAmount = (subtotal - discountAmount) * taxRate;
  const total = subtotal - discountAmount + taxAmount;
  const change = paymentMethod === "cash" ? cashReceived - total : 0;

  const handleCheckout = () => {
    if (paymentMethod === "cash" && cashReceived < total) {
      alert("Cash received is not enough!");
      return;
    }

    // Generate transaction ID
    const tid = `TXN-${Date.now()}`;
    setTransactionId(tid);

    alert(
      `Payment successful!\nTransaction ID: ${tid}\nTotal: $${total.toFixed(2)}`,
    );
    clearCart();
    closeModal();
  };

  const handlePrint = () => {
    const printContents = document.getElementById("receipt-content").innerHTML;
    const originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <Receipt
          cart={cart}
          discount={discount}
          taxRate={taxRate}
          transactionId={transactionId}
          paymentMethod={paymentMethod}
          cashReceived={cashReceived}
          change={change}
        />

        <h4>Select Payment Method:</h4>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="mobile">Mobile</option>
        </select>

        {paymentMethod === "cash" && (
          <div>
            <label>Cash Received: </label>
            <input
              type="number"
              value={cashReceived}
              onChange={(e) => setCashReceived(Number(e.target.value))}
            />
            <p>Change: ${change > 0 ? change.toFixed(2) : "0.00"}</p>
          </div>
        )}

        <button onClick={handlePrint}>Print Receipt</button>
        <button onClick={handleCheckout}>Pay</button>
        <button onClick={closeModal}>Cancel</button>
      </div>
    </div>
  );
};

export default CheckoutModal;
