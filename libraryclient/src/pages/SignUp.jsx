import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast';
import { useAuth } from '../services/auth';
import axios from 'axios'
import { UserPlus, Mail, Lock, Phone, MapPin, BookOpen, User, Hash } from 'lucide-react';


// Helper component for cleaner form structure
const InputField = ({ id, name, type, placeholder, Icon, value, onChange }) => (
  <div>
    <label htmlFor={id} className="sr-only">
      {placeholder}
    </label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon size={20} className="text-gray-400" />
      </div>
      <input
        id={id}
        name={name}
        type={type}
        required
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 text-sm"
      />
    </div>
  </div>
);

// The main application component - now for Registration
export default function SignUp() {
  const navigate = useNavigate();
  const { storeTokens } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: '',
    adhar_number: '', // Placeholder for Aadhaar/Student ID
    password: '',
    mobile: ''
  });
  // const [isModalOpen, setIsModalOpen] = useState(false);
  // const [modalMessage, setModalMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegistration = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/register/", formData).then((res) => {
        toast.success(res.data.message, { position: "top-right" });
        storeTokens(res.data.access, res.data.refresh);
        navigate("/home");
      });

    } catch (err) {
      // Handling both mock error and potential real error structure
      const errorMessage = err.message || "An unexpected error occurred during login.";
      // setError(errorMessage);
      toast.error(errorMessage);
      console.error("Login Error: ", err);
    }
  };

  // This function simulates linking back to the login page
  // const navigateToLogin = (e) => {
  //   e.preventDefault();
  //   setModalMessage('Redirecting to the Login Page (simulated navigation).');
  //   setIsModalOpen(true);
  //   navigate('/login')
  //   // In a full application, you would change a component state or use a router here.
  // };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">

      {/* Main Registration Card Container */}
      <div className="bg-white shadow-2xl rounded-xl w-full max-w-4xl overflow-hidden md:flex">

        {/* LEFT PANEL: Registration Form */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 order-2 md:order-1">
          <div className="flex items-center justify-center space-x-2 text-indigo-700 mb-8 md:hidden">
            <BookOpen size={32} />
            <h1 className="text-2xl font-bold">SeatReserve Registration</h1>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center space-x-3">
            <UserPlus size={28} className="text-indigo-600" />
            <span>Create Account</span>
          </h2>
          <p className="text-gray-500 mb-6">
            Sign up to reserve your ideal study spot.
          </p>

          <form onSubmit={handleRegistration} className="space-y-4">

            {/* Row 1: Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name Input */}
              <InputField
                id="name"
                name="name"
                type="text"
                placeholder="Full Name"
                Icon={User}
                value={formData.name}
                onChange={handleChange}
              />
              {/* Email Input */}
              <InputField
                id="email"
                name="email"
                type="email"
                placeholder="Email Address"
                Icon={Mail}
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Row 2: City and Library/Student ID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* City Input */}
              <InputField
                id="city"
                name="city"
                type="text"
                placeholder="City"
                Icon={MapPin}
                value={formData.city}
                onChange={handleChange}
              />
              {/* Library/Student ID Input (Replaces Aadhaar) */}
              <InputField
                id="adhar_number"
                name="adhar_number"
                type="number"
                placeholder="Adhar Number"
                Icon={Hash}
                value={formData.adhar_number}
                onChange={handleChange}
              />
            </div>

            {/* Row 3: Password and Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Password Input */}
              <InputField
                id="password"
                name="password"
                type="password"
                placeholder="Password"
                Icon={Lock}
                value={formData.password}
                onChange={handleChange}
              />
              {/* Mobile Number Input */}
              <InputField
                id="mobile"
                name="mobile"
                type="tel"
                placeholder="Mobile Number"
                Icon={Phone}
                value={formData.mobile}
                onChange={handleChange}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 transform hover:scale-[1.01]"
              >
                <UserPlus size={20} className="mr-2" />
                Register
              </button>
            </div>
          </form>

          {/* Mobile Login Link */}
          <div className="mt-6 text-center md:hidden">
            <p className="text-sm text-gray-600">
              Already have an account?
              <Link
                to='/login'
                // onClick={navigateToLogin}
                className="font-medium text-indigo-600 hover:text-indigo-500 ml-1"
              >
                Log in here
              </Link>
            </p>
          </div>
        </div>

        {/* RIGHT PANEL: Design and Login Link (Hidden on extra small screens for better mobile focus) */}
        <div className="hidden md:flex md:w-1/2 bg-indigo-700 p-8 flex-col justify-between text-white order-1 md:order-2">
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <BookOpen size={36} className="text-indigo-200" />
              <h1 className="text-3xl font-extrabold tracking-tight">
                SeatReserve
              </h1>
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              Welcome to the Library Community
            </h2>
            <p className="text-indigo-100 mb-6 leading-relaxed">
              Register quickly and easily to gain immediate access to all our study and collaboration spaces. Your perfect seat awaits!
            </p>
          </div>

          <Link
            to='/login'
            className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-white text-indigo-700 font-bold rounded-lg shadow-lg hover:bg-indigo-100 transition duration-300"
          >
            <Lock size={20} />
            <span>Go to Login Page</span>
          </Link>
        </div>

      </div>

      {/* Custom Modal for alerts */}
      {/* <CustomModal
        isOpen={isModalOpen}
        message={modalMessage}
        onClose={() => setIsModalOpen(false)}
      /> */}
    </div>
  );
};


