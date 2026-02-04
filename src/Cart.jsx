const Cart = ({
  cart,
  removeFromCart,
  updateQty,
  discount,
  setDiscount,
  taxRate,
  setTaxRate,
}) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = subtotal * discount;
  const taxAmount = (subtotal - discountAmount) * taxRate;
  const total = subtotal - discountAmount + taxAmount;

  return (
    <div className="cart-panel">
      <h3>Cart 🛒</h3>
      {cart.length === 0 && <p>No items</p>}

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <span>
            {item.name} x {item.qty}
          </span>
          <input
            type="number"
            min="1"
            max={item.stock}
            value={item.qty}
            onChange={(e) => updateQty(item.id, Number(e.target.value))}
          />
          <span>${(item.price * item.qty).toFixed(2)}</span>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      {/* ✅ Discount & Tax Inputs */}
      <div className="discount-tax" style={{ marginTop: "10px" }}>
        <div>
          <label>Discount %:</label>
          <input
            type="number"
            value={discount * 100}
            onChange={(e) => setDiscount(Number(e.target.value) / 100)}
          />
        </div>
        <div>
          <label>Tax %:</label>
          <input
            type="number"
            value={taxRate * 100}
            onChange={(e) => setTaxRate(Number(e.target.value) / 100)}
          />
        </div>
      </div>

      <hr />
      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>Discount: -${discountAmount.toFixed(2)}</p>
      <p>Tax: +${taxAmount.toFixed(2)}</p>
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;
