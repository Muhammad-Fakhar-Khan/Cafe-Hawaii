import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, PartyPopper, CheckCircle2 } from "lucide-react";

export default function Reservations() {
  const [formData, setFormData] = useState({
    date: "",
    guests: "4",
    eventType: "Birthday",
    time: ""
  });

  const timeSlots = [
    { time: "18:00", status: "available" },
    { time: "18:30", status: "available" },
    { time: "19:00", status: "booked" },
    { time: "19:30", status: "available" },
    { time: "20:00", status: "booked" },
    { time: "20:30", status: "available" },
    { time: "21:00", status: "available" },
    { time: "21:30", status: "booked" },
    { time: "22:00", status: "available" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTimeSelect = (time: string) => {
    setFormData({ ...formData, time });
  };

  const handleWhatsAppBooking = () => {
    const phoneNumber = "923001234567"; // Placeholder for Cafe Hawaii
    const message = `Hello Cafe Hawaii! I would like to book a table for a ${formData.eventType}.\n\n📅 Date: ${formData.date || "Not selected"}\n🕒 Time: ${formData.time || "Not selected"}\n👥 Guests: ${formData.guests}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-tropical-wood-dark mb-4"
          >
            Plan Your <span className="text-tropical-orange">Special Day</span>
          </motion.h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Reserve your spot for an unforgettable tropical dining experience. Specializing in birthdays and parties!
          </p>
        </div>

        {/* Booking Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Form Details */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-tropical-wood-dark mb-6 flex items-center gap-2">
                <PartyPopper className="w-5 h-5 text-tropical-orange" />
                Event Details
              </h3>
              
              <div className="space-y-5">
                {/* Event Type */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Event Type</label>
                  <select 
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-orange/50 appearance-none bg-white"
                  >
                    <option value="Birthday">Birthday Party</option>
                    <option value="Casual Dining">Casual Dining</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Corporate Event">Corporate Event</option>
                  </select>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Date</label>
                  <div className="relative">
                    <input 
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-orange/50"
                    />
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  </div>
                </div>

                {/* Guests */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Number of Guests</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      name="guests"
                      min="1"
                      max="50"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-orange/50"
                    />
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Time Slots & Action */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col"
          >
            <div className="mb-6 flex justify-between items-end">
              <h3 className="text-xl font-bold text-tropical-wood-dark">Select Time</h3>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-tropical-green"></div>
                  <span className="text-gray-600">Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-gray-200"></div>
                  <span className="text-gray-600">Booked</span>
                </div>
              </div>
            </div>

            {/* Time Slot Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-10">
              {timeSlots.map((slot, idx) => (
                <button
                  key={idx}
                  disabled={slot.status === "booked"}
                  onClick={() => handleTimeSelect(slot.time)}
                  className={`py-3 rounded-xl border text-sm font-semibold transition-all ${
                    slot.status === "booked" 
                      ? "bg-gray-50 border-gray-100 text-gray-400 cursor-not-allowed line-through decoration-gray-300" 
                      : formData.time === slot.time
                        ? "bg-tropical-green border-tropical-green text-white shadow-md transform scale-105"
                        : "bg-white border-gray-200 text-tropical-wood-dark hover:border-tropical-green hover:text-tropical-green"
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-auto bg-tropical-orange/5 rounded-2xl p-6 border border-tropical-orange/20 text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-tropical-wood-dark font-medium">
                <CheckCircle2 className="w-5 h-5 text-tropical-orange" />
                <span>No credit card required. Pay at the restaurant.</span>
              </div>
              <button
                onClick={handleWhatsAppBooking}
                disabled={!formData.date || !formData.time}
                className="w-full sm:w-auto px-10 py-4 bg-tropical-orange hover:bg-tropical-orange-dark text-white rounded-xl text-lg font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                Confirm Booking via WhatsApp
              </button>
              {(!formData.date || !formData.time) && (
                <p className="text-sm text-tropical-orange-dark">Please select a date and time to continue.</p>
              )}
            </div>

          </motion.div>
        </div>

      </div>
    </div>
  );
}
