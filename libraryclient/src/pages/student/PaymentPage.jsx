import { useNavigate } from "react-router-dom";
import "../../styles/PaymentPage.css";

const PaymentPage = () => {
  const navigate = useNavigate();
  const booking = JSON.parse(localStorage.getItem("currentBooking"));

  const handlePayment = () => {
    alert("Payment Successful ✅");
    localStorage.removeItem("currentBooking");
    navigate("/student/dashboard");
  };

  if (!booking) return <p>No booking found!</p>;

  return (
    <div className="payment-page">
      <h2>Payment Page</h2>
      <p>Seat: {booking.seat_number}</p>
      <p>Duration: {booking.start_date} → {booking.end_date}</p>
      <p>Amount: ₹{booking.price}</p>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
};

export default PaymentPage;
