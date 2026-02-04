import { useState } from "react";
import QRCode from "react-qr-code";

/* ================= BANK QR ================= */
const BANK_QR = {
  aba: "00020101021229370016A00000067701011101130066800000000053038405802KH5908MY SHOP6009PHNOM PENH6304ABCD",
  acleda: "ACLEDA-QR-STRING-HERE",
  wing: "WING-QR-STRING-HERE",
};

/* ================= DEMO DATA ================= */
const DEMO_CART = [
  { id: 1, name: "Coffee", price: 2.5, qty: 2 },
  { id: 2, name: "Cake", price: 3, qty: 1 },
];

export default function POSCheckout() {
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paid, setPaid] = useState(false);

  const discountRate = 0.1; // 10%
  const taxRate = 0.05; // 5%

  const subtotal = DEMO_CART.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const discount = subtotal * discountRate;
  const tax = (subtotal - discount) * taxRate;
  const total = subtotal - discount + tax;

  const method = paymentMethod.toLowerCase();
  const qrValue = BANK_QR[method];

  return (
    <div style={styles.container}>
      <h2>🧾 Your Invoice</h2>

      {/* ===== Cart ===== */}
      <div style={styles.card}>
        {DEMO_CART.map((item) => (
          <div key={item.id} style={styles.row}>
            <span>
              {item.name} x {item.qty}
            </span>
            <span>${(item.price * item.qty).toFixed(2)}</span>
          </div>
        ))}

        <hr />

        <div style={styles.row}>
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div style={styles.row}>
          <span>Discount</span>
          <span>- ${discount.toFixed(2)}</span>
        </div>
        <div style={styles.row}>
          <span>Tax</span>
          <span>+ ${tax.toFixed(2)}</span>
        </div>

        <div style={{ ...styles.row, fontWeight: "bold" }}>
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      {/* ===== Payment Select ===== */}
      <div style={styles.card}>
        <h3>💳 Select Payment</h3>

        <div style={styles.payButtons}>
          <button onClick={() => setPaymentMethod("cash")}>Cash</button>
          <button onClick={() => setPaymentMethod("aba")}>ABA</button>
          <button onClick={() => setPaymentMethod("acleda")}>ACLEDA</button>
          <button onClick={() => setPaymentMethod("wing")}>WING</button>
        </div>
      </div>

      {/* ===== QR Section ===== */}
      {paymentMethod && paymentMethod !== "cash" && qrValue && (
        <div style={styles.card}>
          <h3>📲 Scan to Pay ({paymentMethod.toUpperCase()})</h3>
          <QRCode value={qrValue} size={180} />
          <p>Total: ${total.toFixed(2)}</p>

          <button style={styles.confirmBtn} onClick={() => setPaid(true)}>
            Confirm Payment
          </button>
        </div>
      )}

      {/* ===== Cash ===== */}
      {paymentMethod === "cash" && (
        <div style={styles.card}>
          <h3>💵 Cash Payment</h3>
          <button style={styles.confirmBtn} onClick={() => setPaid(true)}>
            Mark as Paid
          </button>
        </div>
      )}

      {/* ===== Success ===== */}
      {paid && (
        <div style={{ ...styles.card, background: "#e8fff1" }}>
          <h3>✅ Payment Successful</h3>
          <p>Thank you for shopping 🙏</p>
        </div>
      )}
    </div>
  );
}

/* ================= STYLE ================= */
const styles = {
  container: {
    maxWidth: 400,
    margin: "30px auto",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  payButtons: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
  },
  confirmBtn: {
    marginTop: 10,
    width: "100%",
    padding: 10,
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
    cursor: "pointer",
  },
};
