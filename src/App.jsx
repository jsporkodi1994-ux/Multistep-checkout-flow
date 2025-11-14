// App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CheckoutLayout from "./components/CheckoutLayout";
import ShippingForm from "./components/ShippingForm";
import PaymentForm from "./components/PaymentForm";
import ReviewPage from "./components/ReviewPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Parent Route */}
        <Route path="/checkout" element={<CheckoutLayout />}>
          
          {/* Redirect /checkout → /checkout/shipping */}
          <Route index element={<Navigate to="shipping" replace />} />

          {/* Steps */}
          <Route path="shipping" element={<ShippingForm />} />
          <Route path="payment" element={<PaymentForm />} />
          <Route path="review" element={<ReviewPage />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
