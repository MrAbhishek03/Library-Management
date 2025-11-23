import React, { useState, useEffect } from 'react';
import axios from 'axios';
// Importing icons directly from lucide-react
import { User, Mail, Calendar, MapPin, Phone, CreditCard, ChevronDown, Loader2 } from 'lucide-react';

// --- Helper Functions (No Change to Logic) ---
const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
        return dateString;
    }
};

const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
        case 'success':
            return 'bg-green-700 text-green-100'; // Darker success
        case 'pending':
            return 'bg-yellow-700 text-yellow-100'; // Darker pending
        case 'failed':
            return 'bg-red-700 text-red-100'; // Darker failed
        default:
            return 'bg-gray-700 text-gray-100'; // Darker default
    }
};

// --- Sub-Components (Styled for Dark Mode) ---

// Component for a single booking item with expandable payment details
const BookingItem = ({ booking, index }) => {
    const [isOpen, setIsOpen] = useState(false);

    const { start_date, end_date, seat, created_at, payment } = booking;

    return (
        <div className="border border-gray-700 rounded-xl mb-4 overflow-hidden shadow-2xl transition duration-300 transform hover:scale-[1.01] hover:shadow-indigo-900/50">
            {/* Header (Always Visible) */}
            <div
                // Changed background to dark gray and text to white/amber
                className="p-4 bg-gray-800 cursor-pointer flex justify-between items-center transition duration-200 hover:bg-gray-700"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex flex-col sm:flex-row sm:items-center w-full">
                    <div className="flex-1 mb-2 sm:mb-0">
                        <p className="font-semibold text-lg text-indigo-400">Booking #{index + 1}</p>
                        <p className="text-sm text-gray-400 flex items-center">
                            <Calendar className="w-4 h-4 mr-1 text-indigo-500"/> Booked on: {formatDate(created_at)}
                        </p>
                    </div>
                    <div className="text-right sm:ml-4">
                        <span className={`inline-flex items-center px-3 py-1 text-xs font-bold rounded-full ${getStatusColor(payment.status)}`}>
                            {payment.status.toUpperCase()}
                        </span>
                        <p className="text-xl font-bold text-gray-100 mt-1">₹ {payment.amount}</p>
                    </div>
                </div>
                <ChevronDown className={`w-6 h-6 text-gray-400 transform transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
            </div>

            {/* Details (Expandable Content) */}
            {isOpen && (
                // Changed background to slightly lighter dark gray
                <div className="p-4 border-t border-indigo-700 bg-gray-900 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white">
                    {/* Booking Info */}
                    <div>
                        <h4 className="font-bold text-indigo-400 mb-2 border-b pb-1 border-gray-700">Booking Details</h4>
                        <p className="flex justify-between py-1">
                            <span className="text-gray-400">Duration:</span>
                            <span className="font-medium text-gray-100">{formatDate(start_date)} to {formatDate(end_date)}</span>
                        </p>
                        <p className="flex justify-between py-1">
                            <span className="text-gray-400">Seat Number:</span>
                            <span className="font-medium text-gray-100">{seat}</span>
                        </p>
                    </div>
                    {/* Payment Info */}
                    <div>
                        <h4 className="font-bold text-indigo-400 mb-2 border-b pb-1 border-gray-700">Payment Information</h4>
                        <p className="flex justify-between py-1">
                            <span className="text-gray-400">Method:</span>
                            <span className="font-medium text-gray-100 capitalize">{payment.method}</span>
                        </p>
                        <p className="flex justify-between py-1">
                            <span className="text-gray-400">Transaction ID:</span>
                            <span className="font-mono text-xs break-all text-gray-100">
                                {payment.transaction_id || 'N/A (Pending/Failed)'}
                            </span>
                        </p>
                        <p className="flex justify-between py-1">
                            <span className="text-gray-400">Payment Date:</span>
                            <span className="font-medium text-gray-100">{formatDate(payment.created_at)}</span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};


// --- Main App Component (Dark Mode applied) ---
export default function Profile() {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [resetMessage, setResetMessage] = useState(null); // State for confirmation message

  

    // Logic for fetching data (using mock data if no token/server)
    const fetchUserData = async () => {
        const token = localStorage.getItem("access_token");
        console.log("Simulating axios call to fetch user data...");
        setLoading(true);
        try {
             const response=await axios.get("http://127.0.0.1:8000/student/profile/",
                {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
             )
            await new Promise(resolve => setTimeout(resolve, 1500));
            // In a real app, this would be: const response = await axios.get(url);
            // setUserData(response.data);
            setUserData(response.data); 
        } catch (error) {
            console.error("Error fetching data:", error);
            // In a real app, you would handle the error state here
            setUserData(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserData();
    }, []);

    const handleResetPassword = () => {
        // Here you would typically call axios.post('/api/user/reset-password')
        setResetMessage("Password reset email sent! Please check your inbox at " + userData.email);
        setTimeout(() => setResetMessage(null), 5000);
        console.log("Reset password requested for:", userData.email);
    };

    if (loading) {
        return (
            // Dark loading screen
            <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4 font-sans">
                <div className="flex items-center text-indigo-400 p-6 bg-gray-800 rounded-xl shadow-lg">
                    <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                    <span className="text-lg font-medium">Loading user data...</span>
                </div>
            </div>
        );
    }

    if (!userData) {
        return (
            // Dark error screen
            <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
                <p className="text-red-400 font-medium">Failed to load user profile. Please try again.</p>
            </div>
        );
    }

    // Destructure data for easier access
    const { name, email, role, city, profile, bookings } = userData;
    const { mobile, adhar_number } = profile;

    return (
        // The main container now starts with NO top padding (pt-0) and a solid dark background.
        <div className="min-h-screen w-full bg-gray-950 flex justify-center items-start pt-0 pb-12 px-4 font-sans sm:px-8"> 
            
            {/* Main Content Wrapper (Now a dark card) */}
            {/* The mt-8 class creates vertical space BELOW the Navbar while keeping the component's background dark up to the very top. */}
            <div className="w-full max-w-7xl mx-auto bg-gray-800 rounded-3xl shadow-2xl shadow-indigo-900/40 p-6 lg:p-12 mt-8">

                <header className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white border-b-4 border-indigo-500 pb-2 inline-block">
                        {name}'s Profile Dashboard
                    </h1>
                </header>

                {/* Confirmation Message Modal */}
                {resetMessage && (
                    <div className="fixed top-4 left-0 right-0 z-50 px-4">
                        <div className="max-w-md mx-auto bg-green-900 border border-green-700 text-green-200 p-4 rounded-lg shadow-xl flex justify-between items-center">
                            <p className="font-medium text-sm sm:text-base">{resetMessage}</p>
                            <button onClick={() => setResetMessage(null)} className="ml-4 text-green-300 font-bold">&times;</button>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* --- Column 1: Profile and Contact Details --- */}
                    <div className="lg:col-span-1">
                        {/* Inner card with dark background */}
                        <div className="p-6 rounded-2xl shadow-xl border border-t-4 border-indigo-500 h-full bg-gray-900">
                            <div className="flex flex-col items-center mb-6">
                                <div className="w-24 h-24 bg-indigo-900 rounded-full flex items-center justify-center text-indigo-400 mb-3 border-4 border-indigo-700">
                                    <User className="w-12 h-12" />
                                </div>
                                <h2 className="text-2xl font-bold text-white">{name}</h2>
                                <p className="text-md text-indigo-300 font-bold mt-1 bg-indigo-900 px-4 py-1 rounded-full shadow-md">{role}</p>
                            </div>

                            <div className="space-y-4">
                                {/* General Info */}
                                <div className="border-b border-gray-700 pb-4">
                                    <h3 className="text-lg font-semibold text-indigo-400 mb-2">General Information</h3>
                                    <div className="flex items-center text-gray-400">
                                        <MapPin className="w-5 h-5 mr-3 text-indigo-500 flex-shrink-0" />
                                        <span className="font-medium">City:</span>
                                        <span className="ml-2 font-semibold text-white">{city}</span>
                                    </div>
                                </div>

                                {/* Contact Info */}
                                <div className="space-y-3">
                                    <h3 className="text-lg font-semibold text-indigo-400">Contact & Security</h3>
                                    
                                    {/* Email with Reset Option */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-2 rounded-lg bg-gray-800 border border-indigo-700">
                                        <div className="flex items-center text-gray-300">
                                            <Mail className="w-5 h-5 mr-3 text-indigo-500 flex-shrink-0" />
                                            <span className="font-medium text-sm text-gray-200">Email: {email}</span>
                                        </div>
                                        {/* Reset Password Button */}
                                        <button
                                            onClick={handleResetPassword}
                                            className="mt-2 sm:mt-0 px-3 py-1 text-xs font-semibold rounded-full bg-red-600 text-white hover:bg-red-700 transition duration-150 shadow-md transform hover:scale-105"
                                            aria-label="Reset Password"
                                        >
                                            Reset Password
                                        </button>
                                    </div>

                                    {/* Mobile */}
                                    <div className="flex items-center text-gray-300">
                                        <Phone className="w-5 h-5 mr-3 text-indigo-500 flex-shrink-0" />
                                        <span className="font-medium text-sm">Mobile: </span>
                                        <span className="ml-2 font-semibold text-white">{mobile}</span>
                                    </div>

                                    {/* Adhar */}
                                    <div className="flex items-center text-gray-300">
                                        <CreditCard className="w-5 h-5 mr-3 text-indigo-500 flex-shrink-0" />
                                        <span className="font-medium text-sm">Aadhaar: </span>
                                        <span className="ml-2 font-mono text-white">****{adhar_number.slice(-4)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- Column 2 & 3: Bookings List --- */}
                    <div className="lg:col-span-2">
                        <h3 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
                            My Bookings ({bookings.length})
                        </h3>

                        {bookings.length === 0 ? (
                            <div className="p-6 text-center bg-gray-900 rounded-xl shadow-lg border border-gray-700">
                                <p className="text-gray-400">You currently have no bookings.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {bookings.map((booking, index) => (
                                    <BookingItem key={index} booking={booking} index={index} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
