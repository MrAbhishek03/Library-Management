import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Library from "./pages/Library";
import Logout from './pages/Logout'
import Booking from "./pages/Booking";
import StudentDashboard from "./pages/student/SeatBooking";
import PaymentPage from "./pages/student/PaymentPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import SuperuserDashboard from "./pages/superuser/SuperuserDashboard";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import PasswordReset from "./pages/PasswordReset"
import RasmikaChat from "./components/AiChat";
import PrivateRoute from "./services/PrivateRoute";
import AuthRoute from "./services/AuthRoute";

// Main Application Component



// export default function RasmikaChat()
function App() {
  return (
    <Router>
      <Navbar />
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />

          <Route path="/login" element={<AuthRoute> <SignIn /></AuthRoute> } />
          <Route path="/signUp" element={<AuthRoute> <SignUp /></AuthRoute> } />
          <Route path="/logout" element={<PrivateRoute> <Logout /> </PrivateRoute>} />


          <Route path="/reset" element={<AuthRoute><PasswordReset /></AuthRoute>} />

          {/* Dashboards */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/booking" element={<Booking />} />
          {/* <Route path="/chat" element={<RasmikaChat />} /> */}

          <Route path="/profile" element={<PrivateRoute><Profile /> </PrivateRoute>} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/superuser/dashboard" element={<SuperuserDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
