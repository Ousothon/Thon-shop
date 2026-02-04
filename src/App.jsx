import { useState } from "react";
import ProductCard from "./ProductCard.jsx";
import Cart from "./Cart.jsx";
import CheckoutModal from "./CheckoutModal.jsx";

const initialProducts = [
  {
    id: 1,
    name: "Ice Latte",
    price: 1.5,
    stock: 50,
    image:
      "https://130529051.cdn6.editmysite.com/uploads/1/3/0/5/130529051/5BK3PAF4YPP5SRE5JPKFRHWC.jpeg",
  },
  {
    id: 2,
    name: "Hot Latte",
    price: 1.5,
    stock: 40,
    image:
      "https://media.istockphoto.com/id/1152767411/photo/cup-of-coffee-latte-isolated-on-white-background-with-clipping-path.jpg?s=612x612&w=0&k=20&c=24HBAvkahjo8LKV-6DRUklQzPJUqxjmVlBFtV5BG4tU=",
  },
  {
    id: 3,
    name: "Ice Lemon tea",
    price: 1,
    stock: 60,
    image:
      "https://www.errenskitchen.com/wp-content/uploads/2014/08/lemon-Iced-Tea.jpg",
  },
  {
    id: 4,
    name: "Sting",
    price: 0,
    stock: 70,
    image:
      "https://egrocery.asia/wp-content/uploads/2017/10/sting-strawberry-energy-drink-can-320ml-24-can-ctn_1.jpg",
  },
];

function App() {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // ✅ Dynamic discount & tax state
  const [discount, setDiscount] = useState(0.1); // 10%
  const [taxRate, setTaxRate] = useState(0.07); // 7%

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === product.id);
      if (exist) {
        if (exist.qty < product.stock)
          return prev.map((p) =>
            p.id === product.id ? { ...p, qty: p.qty + 1 } : p,
          );
        return prev;
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(cart.filter((p) => p.id !== id));
  const updateQty = (id, qty) =>
    setCart(cart.map((p) => (p.id === id ? { ...p, qty } : p)));
  const clearCart = () => setCart([]);

  return (
    <div className="app-container">
      <h1>🛒 Thon-Shop</h1>

      <div className="main">
        <div className="products-section">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>

        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          updateQty={updateQty}
          discount={discount}
          setDiscount={setDiscount}
          taxRate={taxRate}
          setTaxRate={setTaxRate}
        />
      </div>

      {cart.length > 0 && (
        <button className="checkout-btn" onClick={() => setCheckoutOpen(true)}>
          Checkout
        </button>
      )}

      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          closeModal={() => setCheckoutOpen(false)}
          clearCart={clearCart}
          discount={discount}
          taxRate={taxRate}
        />
      )}
    </div>
  );
}

export default App;
