import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/StudentDashboard.css";

const StudentDashboard = () => {
  const [seats, setSeats] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ seat: "", start_date: "", end_date: "" });
  const navigate = useNavigate();


  useEffect(() => {
    // Fetch seats only when both dates are filled
    if (form.start_date && form.end_date) {
      fetchAvailableSeats(form.start_date, form.end_date);
    }
  }, [form.start_date, form.end_date]);


  const fetchAvailableSeats = async (start, end) => {
    try {
      const token = localStorage.getItem("accessToken"); // store this after login
      console.log(token)
      const res = await API.get(
        `http://127.0.0.1:8000/Student/available-seats/?start_date=${start}&end_date=${end}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setSeats(res.data);
    } catch (err) {
      console.error("Error fetching available seats:", err);
    }
  };


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("accessToken");
      const res = await API.post(
        "bookings/",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      localStorage.setItem("currentBooking", JSON.stringify(res.data));
      navigate("/payment");
    } catch (err) {
      console.error("Booking error:", err.response?.data || err.message);
      alert("Booking failed! Check console for details.");
    }
  };



  return (
    <div className="student-dashboard">
      <h2>Student Dashboard</h2>

      {/* Booking Form */}
      <h3>Book a Seat</h3>
      <form onSubmit={handleBooking} className="booking-form">
        <input
          type="date"
          name="start_date"
          onChange={handleChange}
          required
        />
        <input type="date" name="end_date" onChange={handleChange} required />

        <select name="seat" onChange={handleChange} required>
          <option value="">Select Seat</option>
          {seats.filter((s) => s.available).map((s) => (
            <option key={s.id} value={s.id}>
              {s.seat_number}
            </option>
          ))}
        </select>

        <button type="submit">Proceed to Payment</button>
      </form>

      {/* Available Seats */}
      {form.start_date && form.end_date && (
        <>
          <h3>Available Seats</h3>
          <div className="seats-list">
            {seats.length > 0 ? (
              seats.map((seat) => (
                <div
                  key={seat.id}
                  className={`seat ${seat.available ? "available" : "booked"}`}
                >
                  Seat {seat.seat_number} – {seat.available ? "Available" : "Booked"}
                </div>
              ))
            ) : (
              <p>No seats available for selected dates.</p>
            )}
          </div>
        </>
      )}

      {/* My Bookings */}
      <h3>My Bookings</h3>
      <ul>
        {bookings.map((b) => (
          <li key={b.id}>
            Seat {b.seat_number} | {b.start_date} → {b.end_date}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentDashboard;
