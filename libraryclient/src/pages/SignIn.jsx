import React, { useState } from 'react';
import { LogIn, UserPlus, BookOpen, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast';
import { useAuth } from '../services/auth';
import axios from 'axios'
// The main application component




export default function SignIn() {
    const { storeTokens } = useAuth();
    const navigate = useNavigate();


    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await axios.post("http://localhost:8000/api/login/", form);
            toast.success(res.data.message || "Login successful!", { position: "top-right" });
            storeTokens(res.data.access, res.data.refresh);
            navigate("/");

        } catch (err) {
            console.log("Login Error: ", err.response?.data || err.message);

            // ✅ Extract proper backend message if available
            const errorMessage =
                err.response?.data?.message ||
                err.response?.data?.detail ||
                "Invalid credentials";

            setError(errorMessage);
            toast.error(errorMessage, { position: "top-right" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">

            {/* Main Login Card Container */}
            <div className="bg-white shadow-2xl rounded-xl w-full max-w-4xl overflow-hidden md:flex">

                {/* LEFT PANEL: Registration Information / CTA (Hidden on extra small screens for better mobile focus) */}
                <div className="hidden md:flex md:w-1/2 bg-indigo-700 p-8 flex-col justify-between text-white">
                    <div>
                        <div className="flex items-center space-x-2 mb-8">
                            <BookOpen size={36} className="text-indigo-200" />
                            <h1 className="text-3xl font-extrabold tracking-tight">
                                SeatReserve
                            </h1>
                        </div>

                        <h2 className="text-2xl font-semibold mb-4">
                            New to Our Library Booking System?
                        </h2>
                        <p className="text-indigo-100 mb-6 leading-relaxed">
                            Register now to secure your quiet study space, access special research zones, and manage your bookings effortlessly. Join the academic community!
                        </p>
                    </div>

                    <Link
                        to="/signup"
                        className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-white text-indigo-700 font-bold rounded-lg shadow-lg hover:bg-indigo-100 transition duration-300"
                    >
                        <UserPlus size={20} />
                        <span>Register Now</span>
                    </Link>
                </div>

                {/* RIGHT PANEL: Login Form */}
                <div className="w-full md:w-1/2 p-8 sm:p-12">
                    <div className="flex items-center justify-center space-x-2 text-indigo-700 mb-8 md:hidden">
                        <BookOpen size={32} />
                        <h1 className="text-2xl font-bold">SeatReserve Login</h1>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center space-x-3">
                        <LogIn size={28} className="text-indigo-600" />
                        <span>Sign In</span>
                    </h2>
                    <p className="text-gray-500 mb-8">
                        Access your reserved library space.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail size={20} className="text-gray-400" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="your.email@test.com"
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock size={20} className="text-gray-400" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    autoComplete="current-password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="********"
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                                />
                            </div>
                        </div>

                        {/* Forgot Password Link */}
                        <div className="flex items-center justify-end">
                            <Link
                                to="/reset"
                                // onClick={(e) => { e.preventDefault(); alert('Password reset link sent to your email.'); }}
                                className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition duration-150"
                            >
                                Forgot your password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 transform hover:scale-[1.01]"
                            >
                                <LogIn size={20} className="mr-2" />
                                Log In
                            </button>
                        </div>
                    </form>

                    {/* Mobile Registration CTA */}
                    <div className="mt-8 text-center md:hidden">
                        <p className="text-sm text-gray-600">
                            Don't have an account?
                            <Link
                                to='/signup'
                                className="font-medium text-indigo-600 hover:text-indigo-500 ml-1"
                            >
                                Register here
                            </Link>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

