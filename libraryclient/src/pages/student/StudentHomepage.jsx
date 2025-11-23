import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/StudentHome.css";

const StudentHome = () => {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserName(user.name);
    } else {
      // if not logged in redirect to login
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="home-container">
      {/* Hero Section with Background Image */}
      <header className="hero">
        <div className="overlay">
          <h1>📚 Welcome {userName}!</h1>
          <p>Your study journey starts here. Book your seat and focus without worries.</p>
          <button className="btn" onClick={() => navigate("/book-seat")}>
            Book a Seat
          </button>
        </div>
      </header>

      {/* Features Section */}
      <section className="features">
        <div className="card">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80" alt="Booking" />
          <h3>🪑 Easy Seat Booking</h3>
          <p>Choose your preferred seat with just a few clicks.</p>
        </div>
        <div className="card">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80" alt="Timing" />
          <h3>⏰ Flexible Timings</h3>
          <p>Book for any date and duration that fits your schedule.</p>
        </div>
        <div className="card">
          <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80" alt="Study" />
          <h3>📖 Study in Peace</h3>
          <p>Enjoy a distraction-free environment dedicated to learning.</p>
        </div>
      </section>
    </div>
  );
};

export default StudentHome;
