import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const ContactSection: React.FC = () => {
    const contactInfo = [
        {
            icon: MapPin,
            title: 'Address',
            details: 'Main Campus, Example Road, City Name, Pakistan',
        },
        {
            icon: Phone,
            title: 'Phone',
            details: '+92 300 1234567',
        },
        {
            icon: Mail,
            title: 'Email',
            details: 'info@theguiders.edu.pk',
        },
        {
            icon: Clock,
            title: 'Office Hours',
            details: 'Mon - Sat: 8:00 AM - 4:00 PM',
        },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted');
    };

    return (
        <section className="w-full bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-lg text-sm font-medium mb-4">
                        <Mail className="w-4 h-4" />
                        Get In Touch
                    </div>

                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                        Contact
                        <br />
                        <span className="text-blue-900">Our Team</span>
                    </h2>

                    <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                        Have questions? We'd love to hear from you. Send us a message or visit our campus.
                    </p>
                </div>

                {/* Contact Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

                    {/* Left Side - Contact Information */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>

                        {/* Contact Info Cards */}
                        <div className="space-y-4">
                            {contactInfo.map((info, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-blue-900 transition-all duration-300 flex items-start gap-4"
                                >
                                    <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <info.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">
                                            {info.title}
                                        </h4>
                                        <p className="text-gray-600">{info.details}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Interactive Map Placeholder */}
                        <div className="bg-white rounded-2xl border-2 border-gray-200 p-12 flex flex-col items-center justify-center min-h-[300px]">
                            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                                <MapPin className="w-10 h-10 text-gray-500" />
                            </div>
                            <p className="text-gray-600 font-medium">Interactive Map</p>
                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div className="bg-white rounded-2xl border-2 border-gray-200 p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>

                        <form className="space-y-6">
                            {/* Name and Phone Row */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 outline-none transition-all"
                                        placeholder=""
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 outline-none transition-all"
                                        placeholder=""
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 outline-none transition-all"
                                    placeholder=""
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={6}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 outline-none transition-all resize-none"
                                    placeholder=""
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg"
                            >
                                Send Message
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;