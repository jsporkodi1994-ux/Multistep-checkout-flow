// components/CheckoutLayout.jsx
import { Outlet, NavLink } from "react-router-dom";
import "./../styles.css";

export default function CheckoutLayout() {
  return (
    <div className="checkout-container">
      <h2>🛒 Multi-Step Checkout</h2>

      <div className="checkout-steps">
        <NavLink to="shipping">Shipping</NavLink>
        <NavLink to="payment">Payment</NavLink>
        <NavLink to="review">Review</NavLink>
      </div>

      <div className="checkout-content">
        <Outlet />
      </div>
    </div>
  );
}
