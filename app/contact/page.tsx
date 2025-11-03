'use client'
import React, { useState } from 'react';
// Removed 'next/head', 'useCallback', 'Lightbulb', and 'Loader2'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

// Removed Configuration for Gemini API

const ContactPage: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitted'>('idle');
  
  // Removed State for Gemini Feature

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
    // Simplified: No need to clear FAQ state
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitted');
    // In a real application, you would handle form submission (e.g., API call)
    console.log('Form Submitted:', formState);

    // Reset form after a small delay
    setTimeout(() => {
        setFormStatus('idle');
        setFormState({ name: '', email: '', subject: '', message: '' });
    }, 3000); 
  };
  
  // Removed generateFaqAnswer function

  const contactInfo = {
    address: "গোপালনগর, বারঘরিয়া রোড, বহরমপুর, মালদা, পশ্চিম বঙ্গ, ভারত",
    phone: "+৯১ ৯০০৭-১১২২৩৩", // Example Indian number
    email: "gopalnagarghs@example.com",
    hours: "সকাল ৯:০০ - বিকেল ৪:০০ (রবিবার থেকে বৃহস্পতিবার)",
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 pb-16">
        {/* Header Section */}
        <div className="bg-green-50/50 pt-16 pb-20 text-center shadow-lg">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-extrabold text-green-900 mb-2">
              আমাদের সাথে যোগাযোগ করুন
            </h1>
            <p className="text-lg text-gray-600">
              যেকোনো জিজ্ঞাসা বা তথ্যের জন্য আমাদের সাথে সরাসরি যোগাযোগ করুন।
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Column */}
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 border-b-4 border-green-600 pb-2 mb-6">
              যোগাযোগের তথ্য
            </h2>

            {/* Address */}
            <div className="flex items-start bg-white p-5 rounded-xl shadow-md">
              <MapPin className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-700">আমাদের অবস্থান</p>
                <p className="text-gray-600">{contactInfo.address}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start bg-white p-5 rounded-xl shadow-md">
              <Phone className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-700">ফোন নম্বর</p>
                <p className="text-gray-600">{contactInfo.phone}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start bg-white p-5 rounded-xl shadow-md">
              <Mail className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-700">ইমেল ঠিকানা</p>
                <p className="text-gray-600">{contactInfo.email}</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start bg-white p-5 rounded-xl shadow-md">
              <Clock className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-700">অফিস সময়</p>
                <p className="text-gray-600">{contactInfo.hours}</p>
              </div>
            </div>
          </div>

          {/* Map and Form Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-2xl">
              <h2 className="text-2xl font-bold text-gray-800 border-b-4 border-gray-300 pb-2 mb-6">
                বার্তা পাঠান
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    আপনার নাম
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-3 border"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    ইমেল ঠিকানা
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-3 border"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                    বিষয়
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-3 border"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    আপনার বার্তা (প্রশ্ন বা জিজ্ঞাসা)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-3 border"
                  ></textarea>
                </div>
                
                {/* Removed Gemini Feature Area */}

                <button
                  type="submit"
                  disabled={formStatus === 'submitted'}
                  className="w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-150 ease-in-out disabled:opacity-50"
                >
                  {formStatus === 'submitted' ? (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      <span>বার্তা পাঠানো হয়েছে!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      <span>বার্তা পাঠান</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white p-4 rounded-xl shadow-2xl overflow-hidden">
              <h2 className="text-2xl font-bold text-gray-800 border-b-4 border-gray-300 pb-2 mb-4">
                মানচিত্রে আমাদের খুঁজুন
              </h2>
              <div className="h-64 w-full rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 font-medium">
                মানচিত্র এম্বেড করার স্থান (যেমন Google Maps iframe)
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
