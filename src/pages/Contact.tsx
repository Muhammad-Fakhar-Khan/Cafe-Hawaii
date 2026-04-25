import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#fafaf9] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-tropical-wood-dark mb-4"
          >
            Get in <span className="text-tropical-green">Touch</span>
          </motion.h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We'd love to hear from you. Find us in Gulshan-e-Iqbal or drop us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Cards */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6 hover:shadow-md transition-shadow">
              <div className="bg-tropical-orange/10 p-4 rounded-full text-tropical-orange">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-tropical-wood-dark mb-2">Our Location</h3>
                <p className="text-gray-600">
                  Block 4, Gulshan-e-Iqbal<br />
                  Near Disco Bakery<br />
                  Karachi, Pakistan
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6 hover:shadow-md transition-shadow">
              <div className="bg-tropical-green/10 p-4 rounded-full text-tropical-green">
                <Clock className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-tropical-wood-dark mb-2">Opening Hours</h3>
                <p className="text-gray-600">
                  Monday - Thursday: 12:00 PM - 12:00 AM<br />
                  Friday - Sunday: 12:00 PM - 1:00 AM
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <Phone className="w-6 h-6 text-tropical-orange mb-3" />
                <h3 className="font-bold text-tropical-wood-dark">Call Us</h3>
                <p className="text-gray-600 mt-1">+92 300 1234567</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <Mail className="w-6 h-6 text-tropical-green mb-3" />
                <h3 className="font-bold text-tropical-wood-dark">Email Us</h3>
                <p className="text-gray-600 mt-1">hello@cafehawaii.pk</p>
              </div>
            </div>
          </motion.div>

          {/* Map & Quick Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col"
          >
            {/* Embedded Google Maps Placeholder */}
            <div className="h-64 bg-gray-200 relative w-full">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14476.13601550999!2d67.08502395!3d24.9317548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f4cd69a8e0f%3A0xe5567b545d15a995!2sGulshan-e-Iqbal%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1683706037225!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
                className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply"
              ></iframe>
            </div>

            {/* Quick Contact Form */}
            <div className="p-8 flex-grow">
              <h3 className="text-2xl font-bold text-tropical-wood-dark mb-6">Send a Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-green/50 transition-all"
                  />
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-green/50 transition-all"
                  />
                </div>
                <textarea 
                  rows={4}
                  placeholder="How can we help you?" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-tropical-green/50 transition-all resize-none"
                ></textarea>
                <button 
                  type="button"
                  className="w-full py-4 bg-tropical-orange hover:bg-tropical-orange-dark text-white rounded-xl text-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
