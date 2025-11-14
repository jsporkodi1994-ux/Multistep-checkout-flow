// components/ShippingForm.jsx
import { useNavigate } from "react-router-dom";

export default function ShippingForm() {
  const navigate = useNavigate();

  const handleNext = () => {
    // mock validation
    navigate("../payment");
  };

  return (
    <div>
      <h3>Shipping Information</h3>

      <label>Full Name</label>
      <input type="text" placeholder="Enter name" />

      <label>Address</label>
      <input type="text" placeholder="Enter address" />

      <button onClick={handleNext}>Continue to Payment →</button>
    </div>
  );
}
