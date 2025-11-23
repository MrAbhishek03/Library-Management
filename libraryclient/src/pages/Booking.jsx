import React, { useState, useEffect, useMemo } from "react";
import API from "../services/api";
import toast, { Toaster } from "react-hot-toast";
import {
    CalendarDays,
    CheckCircle,
    AlertTriangle,
    Loader2,
    DollarSign,
    Clock,
    ArrowRight,
    Armchair,
} from "lucide-react";

// --- Configuration ---
const PRICE_PER_MONTH = 500;
const MAX_BOOKING_MONTHS = 6;
const MIN_BOOKING_MONTHS = 1;

// --- Utility Functions ---

// Add or subtract months from a date
const addMonths = (date, months) => {
    const newDate = new Date(date);
    newDate.setMonth(date.getMonth() + months);
    return newDate;
};

// Format Date as YYYY-MM-DD
const formatDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    let month = "" + (d.getMonth() + 1);
    let day = "" + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    return [year, month, day].join("-");
};

// Calculate months between two dates
const calculateBillingMonths = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (startDate >= endDate) return 0;

    let months = (endDate.getFullYear() - startDate.getFullYear()) * 12;
    months += endDate.getMonth() - startDate.getMonth();

    if (endDate.getDate() > startDate.getDate()) months += 1;

    return Math.max(1, Math.min(months, MAX_BOOKING_MONTHS));
};

// --- Main Component ---
export default function Booking() {
    const today = useMemo(() => new Date(), []);
    const [startDateStr, setStartDateStr] = useState(formatDate(today));
    const [endDateStr, setEndDateStr] = useState("");
    const [seats, setSeats] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedSeatId, setSelectedSeatId] = useState(null);
    const [view, setView] = useState("selection"); // 'selection' | 'confirmation'

    const startDate = useMemo(
        () => (startDateStr ? new Date(startDateStr) : null),
        [startDateStr]
    );
    const endDate = useMemo(
        () => (endDateStr ? new Date(endDateStr) : null),
        [endDateStr]
    );

    const minEndDate = useMemo(() => {
        if (!startDate) return null;
        return addMonths(startDate, MIN_BOOKING_MONTHS);
    }, [startDate]);

    const maxEndDate = useMemo(() => {
        if (!startDate) return null;
        return addMonths(startDate, MAX_BOOKING_MONTHS);
    }, [startDate]);

    const durationMonths = useMemo(() => {
        if (!startDate || !endDate || startDate >= endDate) return 0;
        return calculateBillingMonths(startDate, endDate);
    }, [startDate, endDate]);

    const totalCost = useMemo(() => durationMonths * PRICE_PER_MONTH, [durationMonths]);

    const isValidBooking = useMemo(() => {
        if (!startDate || !endDate) return false;
        if (startDate >= endDate) return false;
        if (minEndDate && endDate < minEndDate) return false;
        if (maxEndDate && endDate > maxEndDate) return false;
        return true;
    }, [startDate, endDate, minEndDate, maxEndDate]);

    const validationMessage = useMemo(() => {
        if (!startDate || !endDate) return "Please select both a start and end date.";
        if (startDate >= endDate) return "End date must be after start date.";
        if (minEndDate && endDate < minEndDate)
            return `Minimum booking period is ${MIN_BOOKING_MONTHS} month (${formatDate(
                minEndDate
            )}).`;
        if (maxEndDate && endDate > maxEndDate)
            return `Maximum booking period is ${MAX_BOOKING_MONTHS} months (${formatDate(
                maxEndDate
            )}).`;
        return "";
    }, [startDate, endDate, minEndDate, maxEndDate]);

    // --- Fetch Seats ---
    useEffect(() => {
        setSelectedSeatId(null);

        if (!isValidBooking) {
            setSeats([]);
            return;
        }

        const loadSeats = async () => {
            setIsLoading(true);
            try {
                const token = localStorage.getItem("access_token");
                const res = await API.get(
                    `http://127.0.0.1:8000/student/available-seats/?start_date=${startDateStr}&end_date=${endDateStr}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                setSeats(res.data);
            } catch (error) {
                toast.error("Failed to fetch seat availability.");
                setSeats([]);
            } finally {
                setIsLoading(false);
            }
        };

        loadSeats();
    }, [startDateStr, endDateStr, isValidBooking]);

    // --- Booking Function ---
    const handleBooking = async () => {
        if (!isValidBooking || !selectedSeatId) {
            toast.error("Please ensure dates are valid and a seat is selected.");
            return;
        }

        try {
            setIsLoading(true);
            
            toast.loading("Processing your booking...");
            
            const token = localStorage.getItem("access_token");
            console.log(selectedSeatId, startDateStr, endDateStr, totalCost)
            const response = await API.post(
                "http://127.0.0.1:8000/student/seat-booking/",
                {
                    seat: selectedSeatId,
                    start_date: startDateStr,
                    end_date: endDateStr,
                    method: "upi",
                    amount: totalCost,
                    
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );


            if (response.status === 201 || response.data.success) {
                toast.dismiss();
                toast.success("Seat booked successfully!");
                setView("confirmation");
            } else {
                toast.dismiss();
                toast.error("Booking failed. Try again.");
            }
        } catch (error) {
            console.error(error);
            toast.dismiss();
            toast.error("Network or server error during booking.");
        } finally {
            setIsLoading(false);
        }
    };

    // --- Booking Summary Component ---
    const BookingSummary = () => (
        <div className="p-4 bg-white rounded-lg shadow-md border border-gray-200">
            <h3 className="text-xl font-bold text-indigo-700 mb-3 border-b pb-2">
                Your Booking Details
            </h3>
            <div className="space-y-2">
                <div className="flex justify-between items-center text-gray-700">
                    <span className="flex items-center font-medium">
                        <CalendarDays className="w-4 h-4 mr-2 text-indigo-500" /> Start Date:
                    </span>
                    <span className="font-semibold">{startDateStr}</span>
                </div>
                <div className="flex justify-between items-center text-gray-700">
                    <span className="flex items-center font-medium">
                        <Clock className="w-4 h-4 mr-2 text-indigo-500" /> End Date:
                    </span>
                    <span className="font-semibold">{endDateStr}</span>
                </div>
                <div className="flex justify-between items-center text-gray-700 pt-2 border-t border-dashed">
                    <span className="flex items-center font-medium">
                        <ArrowRight className="w-4 h-4 mr-2 text-indigo-500" /> Duration:
                    </span>
                    <span className="font-semibold text-lg text-indigo-600">
                        {durationMonths} Month{durationMonths > 1 ? "s" : ""}
                    </span>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-indigo-200">
                <div className="flex justify-between items-center text-gray-800">
                    <span className="flex items-center text-base">
                        <DollarSign className="w-4 h-4 mr-2 text-gray-600" /> Price per Month:
                    </span>
                    <span className="text-base font-medium">₹{PRICE_PER_MONTH}</span>
                </div>
                <div className="flex justify-between items-center text-2xl font-bold text-gray-900 mt-2">
                    <span>Total Payment:</span>
                    <span className="text-indigo-600">₹{totalCost}</span>
                </div>
            </div>
        </div>
    );

    // --- Confirmation View ---
    const ConfirmationView = () => (
        <div className="p-8 bg-white shadow-2xl rounded-xl max-w-lg mx-auto mt-10">
            <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-extrabold text-gray-800 mb-2">
                    Booking Confirmed!
                </h2>
                <p className="text-gray-600 mb-6">
                    Thank you for securing your library study space.
                </p>
            </div>
            <BookingSummary />
            <button
                onClick={() => {
                    setView("selection");
                    setStartDateStr(formatDate(today));
                    setEndDateStr("");
                    setSelectedSeatId(null);
                }}
                className="w-full mt-6 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors"
            >
                Start New Booking
            </button>
        </div>
    );

    // --- Seat Grid ---
    const renderSeatGrid = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center p-8 bg-gray-50 rounded-lg shadow-inner">
                    <Loader2 className="w-6 h-6 animate-spin text-indigo-600 mr-3" />
                    <p className="text-gray-600 font-medium">Checking available seats...</p>
                </div>
            );
        }

        if (!isValidBooking) {
            return (
                <div className="p-6 bg-red-100 border border-red-300 rounded-lg text-red-700 text-center">
                    <AlertTriangle className="w-5 h-5 inline-block mr-2" />
                    <p className="font-semibold">{validationMessage}</p>
                </div>
            );
        }

        if (seats.length === 0) {
            return (
                <div className="p-6 bg-yellow-100 border border-yellow-300 rounded-lg text-yellow-700 text-center">
                    <AlertTriangle className="w-5 h-5 inline-block mr-2" />
                    <p className="font-semibold">
                        No seats found for this date range. Try different dates.
                    </p>
                </div>
            );
        }

        const availableSeats = seats.filter((s) => s.available);
        const unavailableSeats = seats.filter((s) => !s.available);

        return (
            <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">
                    Available Seats ({availableSeats.length})
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {availableSeats.map((seat) => (
                        <button
                            key={seat.id}
                            onClick={() =>
                                setSelectedSeatId(seat.id === selectedSeatId ? null : seat.id)
                            }
                            className={`flex flex-col items-center justify-center p-4 rounded-xl shadow-md transition-all duration-200 ${selectedSeatId === seat.id
                                    ? "bg-indigo-600 text-white ring-4 ring-indigo-300 scale-[1.02]"
                                    : "bg-white text-gray-700 hover:bg-indigo-50 hover:shadow-lg"
                                }`}
                        >
                            <Armchair className="w-6 h-6 mb-2" />
                            <span className="font-bold text-lg">{seat.seat_number}</span>
                            <span className="text-xs opacity-70">{seat.type || "N/A"}</span>
                        </button>
                    ))}
                </div>

                <h3 className="text-xl font-semibold text-gray-800 border-b pb-2 mt-8">
                    Unavailable Seats ({unavailableSeats.length})
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {unavailableSeats.map((seat) => (
                        <div
                            key={seat.id}
                            className="flex flex-col items-center justify-center p-4 rounded-xl shadow-inner bg-gray-200 text-gray-500 cursor-not-allowed opacity-60"
                        >
                            <Armchair className="w-6 h-6 mb-2" />
                            <span className="font-bold text-lg">{seat.seat_number}</span>
                            <span className="text-xs opacity-70">{seat.type || "N/A"}</span>
                            <span className="text-xs mt-1 text-red-500">Booked</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    // --- Main Render ---
    if (view === "confirmation") return <ConfirmationView />;

    return (
        <div className="min-h-screen bg-indigo-50 p-4 sm:p-8 font-['Inter']">
            <Toaster position="top-center" reverseOrder={false} />

            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-10 p-6 bg-white shadow-xl rounded-xl">
                    <h1 className="text-4xl font-extrabold text-indigo-700 mb-2">
                        Library Seat Reservation
                    </h1>
                    <p className="text-lg text-gray-600">
                        Secure your study space for up to 6 months.
                    </p>
                </header>

                <main className="space-y-10">
                    {/* Step 1: Date Selection */}
                    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border-t-4 border-indigo-500">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                            <CalendarDays className="w-6 h-6 mr-3 text-indigo-500" /> 1. Select
                            Your Dates
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col space-y-2">
                                <label
                                    htmlFor="startDate"
                                    className="text-sm font-medium text-gray-700"
                                >
                                    Start Date (Today or Future)
                                </label>
                                <input
                                    type="date"
                                    id="startDate"
                                    value={startDateStr}
                                    min={formatDate(today)}
                                    onChange={(e) => {
                                        setStartDateStr(e.target.value);
                                        setEndDateStr("");
                                    }}
                                    className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                                    required
                                />
                            </div>

                            <div className="flex flex-col space-y-2">
                                <label
                                    htmlFor="endDate"
                                    className="text-sm font-medium text-gray-700"
                                >
                                    End Date (Min 1 Month, Max 6 Months)
                                </label>
                                <input
                                    type="date"
                                    id="endDate"
                                    value={endDateStr}
                                    min={formatDate(minEndDate || today)}
                                    max={formatDate(maxEndDate)}
                                    disabled={!startDateStr}
                                    onChange={(e) => setEndDateStr(e.target.value)}
                                    className={`p-3 border border-gray-300 rounded-lg transition duration-150 ${!startDateStr
                                            ? "bg-gray-100 cursor-not-allowed"
                                            : "focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        }`}
                                    required
                                />
                            </div>
                        </div>

                        {validationMessage && startDateStr && endDateStr && (
                            <p className="mt-4 text-sm text-red-600 flex items-center p-2 bg-red-50 rounded-md">
                                <AlertTriangle className="w-4 h-4 mr-2" />
                                {validationMessage}
                            </p>
                        )}
                    </div>

                    {/* Step 2: Seat Selection */}
                    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border-t-4 border-indigo-500">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                            <Armchair className="w-6 h-6 mr-3 text-indigo-500" /> 2. Select Your
                            Seat
                        </h2>
                        {renderSeatGrid()}
                    </div>

                    {/* Step 3: Payment Summary */}
                    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border-t-4 border-indigo-500">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                            <DollarSign className="w-6 h-6 mr-3 text-indigo-500" /> 3. Payment
                            Summary
                        </h2>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <BookingSummary />

                            <div className="p-4 bg-indigo-50 rounded-lg shadow-inner flex flex-col justify-between">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-lg font-medium text-gray-700 border-b pb-2">
                                        <span>Selected Seat:</span>
                                        <span
                                            className={`text-2xl font-extrabold ${selectedSeatId ? "text-indigo-600" : "text-gray-400"
                                                }`}
                                        >
                                            {selectedSeatId || "None"}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Please review all details before confirming your booking.
                                    </p>
                                </div>

                                <button
                                    onClick={handleBooking}
                                    disabled={!isValidBooking || !selectedSeatId || isLoading}
                                    className={`mt-6 py-3 px-4 w-full rounded-lg font-semibold transition-all duration-150 ${!isValidBooking || !selectedSeatId || isLoading
                                            ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                                            : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg"
                                        }`}
                                >
                                    {isLoading ? (
                                        <span className="flex items-center justify-center">
                                            <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                            Booking...
                                        </span>
                                    ) : (
                                        "Confirm Booking"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
