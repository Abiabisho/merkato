'use client';
import { useState } from 'react';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <div className="container mx-auto px-4 py-10 max-w-4xl">
            <h2 className="text-3xl font-bold text-[#1F3864] text-center mb-8">Get In Touch With Us</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact Info Store Details */}
                <div className="bg-white p-6 rounded-xl shadow-sm border space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">Merkato Store HQ</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        Have questions about our Ethiopian products or bulk orders? Reach out to us directly through any of our channels.
                    </p>

                    <div className="space-y-4 text-sm">
                        <p className="flex items-center gap-3 text-gray-700">
                            📍 <strong>Address:</strong> Bole Road, Mega Building 4th Floor, Addis Ababa, Ethiopia
                        </p>
                        <p className="flex items-center gap-3 text-gray-700">
                            📞 <strong>Phone:</strong> +251 911 00 00 00 / +251 116 00 00 00
                        </p>
                        <p className="flex items-center gap-3 text-gray-700">
                            ✉️ <strong>Email:</strong> support@merkatostore.com
                        </p>
                        <p className="flex items-center gap-3 text-gray-700">
                            🕒 <strong>Working Hours:</strong> Mon - Sat: 8:00 AM - 7:00 PM (EAT)
                        </p>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Send us a Message</h3>

                    {submitted && (
                        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm text-center font-medium animate-pulse">
                            📩 Thank you! Your inquiry has been sent successfully.
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name</label>
                            <input type="text" required placeholder="John Doe" className="w-full border p-2.5 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Email Address</label>
                            <input type="email" required placeholder="john@example.com" className="w-full border p-2.5 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Subject</label>
                            <select className="w-full border p-2.5 text-sm rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-400">
                                <option>General Inquiry</option>
                                <option>Order Tracking & Shipping</option>
                                <option>Ethiopian Product Sourcing</option>
                                <option>Wholesale/Bulk Orders</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">Your Message</label>
                            <textarea required rows={4} placeholder="Type your message here..." className="w-full border p-2.5 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-400"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-[#1F3864] text-white py-2.5 rounded-lg font-medium hover:bg-blue-900 transition text-sm shadow-md">
                            Submit Inquiry
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}