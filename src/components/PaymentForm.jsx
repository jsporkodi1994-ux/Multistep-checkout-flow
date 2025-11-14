// components/PaymentForm.jsx
import { useNavigate } from "react-router-dom";

export default function PaymentForm() {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate("../review");
  };

  const handleBack = () => {
    navigate("../shipping");
  };

  return (
    <div>
      <h3>Payment Details</h3>

      <label>Card Number</label>
      <input type="text" placeholder="xxxx xxxx xxxx" />

      <label>Expiry</label>
      <input type="text" placeholder="MM/YY" />

      <div className="btn-row">
        <button onClick={handleBack}>← Back</button>
        <button onClick={handleNext}>Review Order →</button>
      </div>
    </div>
  );
}
