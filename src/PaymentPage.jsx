import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PaymentPage = ({ amount, onSuccess }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // simulate payment delay 2 seconds
    const timer = setTimeout(() => {
      alert(`Payment of $${amount.toFixed(2)} successful!`);
      onSuccess(); // clear cart
      navigate("/"); // back to main POS page
    }, 2000);

    return () => clearTimeout(timer);
  }, [amount, onSuccess, navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Processing Payment...</h2>
      <p>Amount: ${amount.toFixed(2)}</p>
      <p>Please wait, do not close the page.</p>
    </div>
  );
};

export default PaymentPage;
