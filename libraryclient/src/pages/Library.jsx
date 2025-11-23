import React from 'react';
import { BookOpen, Search, Zap, Star, LayoutGrid, Palette, Rss, Calendar, Monitor, Globe } from 'lucide-react';

// Sample data for the Featured Collections section
const featuredCollections = [
  { title: "Young Adult Fantasies", description: "Magical worlds and thrilling adventures for young readers.", icon: BookOpen, bgColor: "bg-indigo-100", textColor: "text-indigo-600" },
  { title: "Science & Technology", description: "Stay current with the latest breakthroughs and innovations.", icon: Zap, bgColor: "bg-cyan-100", textColor: "text-cyan-600" },
  { title: "Classic Novels", description: "Timeless stories that continue to shape our world and culture.", icon: Star, bgColor: "bg-pink-100", textColor: "text-pink-600" },
  { title: "Graphic Design & Art", description: "Inspire your next project with books on visual arts and creativity.", icon: Palette, bgColor: "bg-fuchsia-100", textColor: "text-fuchsia-600" },
  { title: "Daily News & Journals", description: "Access digital newspapers and academic journals instantly.", icon: Rss, bgColor: "bg-green-100", textColor: "text-green-600" },
];

/**
 * Feature card component for reusable styling.
 */
const FeatureCard = ({ icon: Icon, title, description, color, linkText }) => (
  <div className={`p-8 rounded-2xl shadow-xl transition-all duration-500 hover:shadow-3xl hover:translate-y-[-5px] bg-white border-b-4 border-${color}-500`}>
    <div className="flex justify-center mb-4">
      <div className={`p-3 rounded-full bg-${color}-100`}>
        <Icon className={`h-8 w-8 text-${color}-600`} />
      </div>
    </div>
    <h2 className="text-xl font-bold text-gray-800 mb-2">{title}</h2>
    <p className="text-gray-600 text-base">{description}</p>
    {linkText && (
      <button className={`mt-4 text-sm font-semibold flex items-center mx-auto text-${color}-600 hover:text-${color}-800 transition`}>
        {linkText}
        <span className="ml-1">→</span>
      </button>
    )}
  </div>
);

/**
 * Vibrant and Responsive Library Page Content Component.
 */
function HomeContent() {
  
  // Custom button class for a vibrant look and animation
  const ctaButtonClasses = "mt-10 px-10 py-4 bg-indigo-600 text-white font-extrabold text-xl rounded-full shadow-2xl hover:bg-indigo-700 transition duration-300 transform hover:scale-105 active:scale-95 ring-4 ring-cyan-300/50";
  
  return (
    <div className="relative min-h-screen font-sans overflow-hidden bg-blue-50">
      {/* Subtle Animated Background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="animate-pulse-slow absolute top-1/4 left-1/4 h-64 w-64 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="animate-pulse-slow absolute bottom-1/4 right-1/4 h-64 w-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl animation-delay-5000"></div>
      </div>

      {/* Hero Section - Renamed to Library Welcome */}
      <div className="relative z-10 pt-20 pb-24 text-center bg-white shadow-lg">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black text-gray-900 tracking-tighter leading-tight animate-fade-in-down">
            Welcome to <span className="text-cyan-600">LibraryHub</span>: Your Center for <span className="text-indigo-700">Learning</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up">
            Everything you need for your studies, from reserving a quiet desk to accessing premium digital journals.
          </p>
          
          {/* CTA Button */}
          <button className={ctaButtonClasses}>
            <span className="flex items-center justify-center">
              <Globe className="h-6 w-6 mr-2" /> Start Exploring Resources
            </span>
          </button>
        </div>
      </div>
      
      {/* Search Bar Feature */}
      <div className="relative -mt-10 z-20 max-w-4xl mx-auto px-4">
        <div className="bg-white p-2 rounded-xl shadow-2xl border-2 border-indigo-100 transition duration-300 hover:shadow-indigo-300/50 transform hover:scale-[1.01]">
          <input
            type="text"
            placeholder="Search our vast collection or look up a resource..."
            className="w-full p-4 text-lg rounded-lg outline-none focus:ring-4 focus:ring-cyan-300/70 transition duration-200"
          />
          <Search className="absolute right-6 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400" />
        </div>
      </div>

      {/* --- Feature Grid Section: Essential Library Services --- */}
      <div className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center text-indigo-700 mb-12">Essential Library Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <FeatureCard 
            icon={Calendar} 
            title="Instant Seat Booking" 
            description="Reserve your ideal study desk or group room instantly through our portal." 
            color="indigo"
            linkText="Book a Spot"
          />

          <FeatureCard 
            icon={Monitor} 
            title="High-Speed Access" 
            description="Enjoy dedicated computer labs and blazing-fast, free Wi-Fi connectivity." 
            color="cyan"
            linkText="See Tech Specs"
          />
          
          <FeatureCard 
            icon={Star} 
            title="Top Digital Content" 
            description="Access exclusive digital content, e-books, and academic journals." 
            color="pink"
            linkText="Browse E-Content"
          />
          
          <FeatureCard 
            icon={BookOpen} 
            title="Interlibrary Loans" 
            description="Request and track books not currently in our collection from partner libraries." 
            color="fuchsia"
            linkText="Request a Book"
          />
        </div>
      </div>
      
      {/* --- NEW SECTION: Seat Booking Overview (Focus Content) --- */}
      <div className="py-16 bg-white border-t border-b border-cyan-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-center text-indigo-700 mb-4">Book Your Perfect Study Spot</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            From quiet individual desks to collaborative group study rooms, find and reserve your space in three easy steps.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Step 1 */}
            <div className="p-8 rounded-xl bg-blue-50 shadow-lg transform transition duration-300 hover:shadow-xl hover:bg-blue-100">
              <span className="text-5xl font-extrabold text-cyan-600 block mb-3">1</span>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Check Availability</h3>
              <p className="text-gray-600">View real-time floor plans and see which desks or rooms are open right now.</p>
            </div>
            
            {/* Step 2 */}
            <div className="p-8 rounded-xl bg-blue-50 shadow-lg transform transition duration-300 hover:shadow-xl hover:bg-blue-100">
              <span className="text-5xl font-extrabold text-cyan-600 block mb-3">2</span>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Select & Confirm</h3>
              <p className="text-gray-600">Choose your preferred time slot and seat location (near a window, power outlet, etc.).</p>
            </div>

            {/* Step 3 */}
            <div className="p-8 rounded-xl bg-blue-50 shadow-lg transform transition duration-300 hover:shadow-xl hover:bg-blue-100">
              <span className="text-5xl font-extrabold text-cyan-600 block mb-3">3</span>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Enjoy Your Session</h3>
              <p className="text-gray-600">Receive a confirmation with a QR code for easy check-in at your reserved spot.</p>
            </div>
          </div>
          
          <button className="mt-12 px-8 py-3 bg-cyan-500 text-white font-semibold rounded-full shadow-lg hover:bg-cyan-600 transition duration-300 transform hover:scale-[1.05]">
            Reserve Your Seat Now
          </button>
        </div>
      </div>

      {/* --- Technology & Resources Section (Focus Content) --- */}
      <div className="py-20 max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-indigo-700 mb-12">Modern Technology for Modern Learners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              
              {/* Image Placeholder */}
              <div className="rounded-xl overflow-hidden shadow-2xl transition duration-500 hover:shadow-indigo-400/50">
                  <img 
                      src="https://placehold.co/600x400/374151/ffffff?text=Modern+Study+Area" 
                      alt="Modern Library Interior" 
                      className="w-full h-full object-cover transform hover:scale-[1.05] transition duration-500"
                  />
              </div>

              {/* Text Content */}
              <div className="space-y-6 text-left p-4 md:p-0">
                  <div className="flex items-start space-x-4">
                      <Monitor className="h-6 w-6 text-cyan-600 flex-shrink-0 mt-1" />
                      <div>
                          <h3 className="text-xl font-bold text-gray-800">Advanced Computer Labs</h3>
                          <p className="text-gray-600">High-performance workstations with specialized software for creative and academic projects.</p>
                      </div>
                  </div>
                  <div className="flex items-start space-x-4">
                      <Zap className="h-6 w-6 text-cyan-600 flex-shrink-0 mt-1" />
                      <div>
                          <h3 className="text-xl font-bold text-gray-800">Ultra-Fast Wi-Fi</h3>
                          <p className="text-gray-600">Stream lectures, download large files, and study online without any interruptions.</p>
                      </div>
                  </div>
                  <div className="flex items-start space-x-4">
                      <Rss className="h-6 w-6 text-cyan-600 flex-shrink-0 mt-1" />
                      <div>
                          <h3 className="text-xl font-bold text-gray-800">Digital Archive Access</h3>
                          <p className="text-gray-600">Explore millions of digitized documents, historical records, and academic papers.</p>
                      </div>
                  </div>
                  <button className="mt-6 px-6 py-3 bg-indigo-500 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-600 transition duration-300">
                      Explore All Tech Resources
                  </button>
              </div>
          </div>
      </div>


      {/* --- Featured Collections --- */}
      <div className="py-16 bg-white border-t border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-cyan-600 mb-10">Curated Reading Collections</h2>
          <p className="text-center text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Explore our curated digital shelves! Click on a collection to dive into a world of specialized books and resources.
          </p>
          
          {/* Collections Grid - Horizontal scroll on small screens, grid on large */}
          <div className="flex overflow-x-auto lg:grid lg:grid-cols-3 xl:grid-cols-5 gap-6 pb-4 lg:pb-0 scrollbar-hide">
            {featuredCollections.map((collection, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 lg:w-full p-6 rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.03] cursor-pointer"
                style={{ backgroundColor: collection.bgColor }}
              >
                <div className="flex items-center space-x-4">
                  <collection.icon className={`h-8 w-8 ${collection.textColor}`} />
                  <h3 className={`text-xl font-bold ${collection.textColor}`}>{collection.title}</h3>
                </div>
                <p className="mt-3 text-sm text-gray-700">{collection.description}</p>
                <button className={`mt-4 text-sm font-semibold flex items-center ${collection.textColor} hover:underline`}>
                    View Collection →
                </button>
              </div>
            ))}
          </div>

        </div>
      </div>

      <div className="py-12 text-center text-gray-500 text-sm">
        <p>LibraryHub &copy; 2025. All rights reserved.</p>
      </div>

      {/* Custom CSS for Animations and Scrollbar Hide */}
      <style>{`
        @keyframes fadeInDown {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseSlow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-fade-in-down {
          animation: fadeInDown 1s ease-out;
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out 0.3s forwards;
          opacity: 0;
        }
        .animate-pulse-slow {
          animation: pulseSlow 10s infinite alternate;
        }
        .shadow-3xl {
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3);
        }
        /* Custom scrollbar hide for horizontal collection view on mobile */
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none; /* IE and Edge */
            scrollbar-width: none; /* Firefox */
        }
      `}</style>
    </div>
  );
}

// Main App component now just renders the HomeContent
export default function Library() {
  return (
    <div className="min-h-screen bg-blue-50">
      <HomeContent />
    </div>
  );
}
