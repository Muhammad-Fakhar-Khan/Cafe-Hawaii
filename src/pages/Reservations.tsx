import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Clock, PartyPopper } from "lucide-react";

export default function Reservations() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "2",
    eventType: "Casual Dining"
  });

  const [availabilityStatus, setAvailabilityStatus] = useState<"idle" | "checking" | "available" | "unavailable">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setAvailabilityStatus("idle"); // Reset status when form changes
  };

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    setAvailabilityStatus("checking");
    
    // Simulate API call for booking logic
    setTimeout(() => {
      // Mock logic: weekend evenings are "unavailable" for > 6 guests without prior notice
      const isWeekend = new Date(formData.date).getDay() === 0 || new Date(formData.date).getDay() === 6;
      const isEvening = parseInt(formData.time.split(":")[0]) >= 18;
      
      if (isWeekend && isEvening && parseInt(formData.guests) > 6) {
        setAvailabilityStatus("unavailable");
      } else {
        setAvailabilityStatus("available");
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-tropical-wood-dark mb-4"
          >
            Book a <span className="text-tropical-orange">Table</span>
          </motion.h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Reserve your spot for an unforgettable tropical dining experience. We specialize in birthdays and special events!
          </p>
        </div>

        {/* Booking Form Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-tropical-orange/20"
        >
          <div className="md:flex">
            {/* Left side Image / Info */}
            <div className="md:w-2/5 bg-tropical-wood-dark p-10 text-white relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-64 h-64 bg-tropical-orange opacity-20 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="relative z-10 space-y-6">
                <h3 className="text-2xl font-bold text-tropical-green-light">Events & Birthdays</h3>
                <p className="text-gray-300">
                  Planning a special day? Let us make it magical. Enjoy custom decor, a complimentary dessert, and an exclusive photo session with our exotic birds.
                </p>
              </div>

              <div className="relative z-10 mt-12 space-y-4">
                <div className="flex items-center space-x-3 text-tropical-orange-light">
                  <PartyPopper className="w-5 h-5" />
                  <span className="font-medium">Special Event Packages</span>
                </div>
                <div className="flex items-center space-x-3 text-tropical-orange-light">
                  <Users className="w-5 h-5" />
                  <span className="font-medium">Accommodates up to 50 guests</span>
                </div>
              </div>
            </div>

            {/* Right side Form */}
            <div className="md:w-3/5 p-10">
              <form onSubmit={handleCheckAvailability} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-orange/50 transition-all"
                      />
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Time</label>
                    <div className="relative">
                      <input 
                        type="time" 
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-orange/50 transition-all"
                      />
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Guests */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Number of Guests</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        name="guests"
                        min="1"
                        max="50"
                        required
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-orange/50 transition-all"
                      />
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                  </div>

                  {/* Event Type */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Event Type</label>
                    <div className="relative">
                      <select 
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-orange/50 transition-all appearance-none"
                      >
                        <option value="Casual Dining">Casual Dining</option>
                        <option value="Birthday">Birthday</option>
                        <option value="Anniversary">Anniversary</option>
                        <option value="Corporate Event">Corporate Event</option>
                      </select>
                      <PartyPopper className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Status Message */}
                {availabilityStatus === "checking" && (
                  <div className="p-4 rounded-xl bg-blue-50 text-blue-700 text-sm animate-pulse flex justify-center items-center">
                    Checking real-time availability...
                  </div>
                )}
                {availabilityStatus === "available" && (
                  <div className="p-4 rounded-xl bg-green-50 text-tropical-green text-sm flex justify-between items-center">
                    <span>🎉 Great news! A table is available for your selected time.</span>
                    <button type="button" className="font-bold underline">Confirm Booking</button>
                  </div>
                )}
                {availabilityStatus === "unavailable" && (
                  <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm">
                    Sorry, we don't have enough capacity for that time. Please try a different time or date, or call us for special arrangements.
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={availabilityStatus === "checking"}
                  className="w-full py-4 bg-tropical-green hover:bg-tropical-green-dark text-white rounded-xl text-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {availabilityStatus === "checking" ? "Checking..." : "Check Availability"}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
