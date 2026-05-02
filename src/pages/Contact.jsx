import React from 'react';
import ContactForm from '../components/ContactForm';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-pink-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-3">Contact Us</h1>
          <p className="text-gray-500 max-w-lg mx-auto">We would love to hear from you! Reach out to us for admissions, queries, or just to say hello.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8">
            <h2 className="text-xl font-extrabold text-blue-900 mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* Info */}
          <div className="space-y-6">
            {/* School Info Card */}
            <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100">
              <h2 className="text-xl font-extrabold text-blue-900 mb-6">School Information</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-blue-700" />
                  </div>
                  <div>
                    <div className="font-bold text-blue-900 text-sm mb-0.5">Address</div>
                    <div className="text-gray-600 text-sm">123 Happiness Street,<br />Dream City, 12345</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-green-700" />
                  </div>
                  <div>
                    <div className="font-bold text-blue-900 text-sm mb-0.5">Phone</div>
                    <div className="text-gray-600 text-sm">+1 234 567 8900</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-yellow-700" />
                  </div>
                  <div>
                    <div className="font-bold text-blue-900 text-sm mb-0.5">Email</div>
                    <div className="text-gray-600 text-sm">info@littlestars.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-pink-700" />
                  </div>
                  <div>
                    <div className="font-bold text-blue-900 text-sm mb-0.5">Office Hours</div>
                    <div className="text-gray-600 text-sm">Mon - Fri: 8:00 AM – 4:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-sm h-52 bg-gray-100 flex items-center justify-center">
              <iframe
                title="School Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-74.01739762346316!3d40.7127842714428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e28c1191%3A0x49f75d3281df052a!2s150%20Park%20Row%2C%20New%20York%2C%20NY%2010007!5e0!3m2!1sen!2sus!4v1697234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
