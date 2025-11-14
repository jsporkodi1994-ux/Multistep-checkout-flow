// components/ReviewPage.jsx
import { useNavigate } from "react-router-dom";

export default function ReviewPage() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("../payment");
  };

  return (
    <div>
      <h3>Review Your Order</h3>

      <p>✔ Shipping Address Provided</p>
      <p>✔ Payment Method Added</p>

      <div className="btn-row">
        <button onClick={handleBack}>← Back to Payment</button>
        <button className="confirm">Confirm Order ✔</button>
      </div>
    </div>
  );
}
