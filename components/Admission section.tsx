'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Upload, CreditCard, CheckCircle2 } from 'lucide-react';

const AdmissionSection: React.FC = () => {
  const steps = [
    {
      icon: FileText,
      number: '01',
      title: 'Fill Application',
      description: 'Complete the online application form or visit our campus for physical forms.',
    },
    {
      icon: Upload,
      number: '02',
      title: 'Submit Documents',
      description: 'Provide required documents including previous academic records.',
    },
    {
      icon: CreditCard,
      number: '03',
      title: 'Pay Fee',
      description: 'Submit admission and tuition fees as per the fee structure.',
    },
    {
      icon: CheckCircle2,
      number: '04',
      title: 'Get Enrolled',
      description: 'Receive confirmation and welcome pack to start your journey.',
    },
  ];

  const documents = [
    'Birth Certificate / B-Form',
    'Previous School Leaving Certificate',
    'Last Academic Result Card',
    'Passport Size Photographs (4)',
    "Parent's CNIC Copy",
    'Character Certificate',
  ];

  return (
    <div className="min-h-screen w-full bg-[#003875] relative overflow-hidden py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Pattern/Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#003875] via-[#004185] to-[#002e5c] opacity-90"></div>
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-5"
          >
            <span className="bg-[#FF6B1A]/10 text-[#FF8A3D] px-4 py-2 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 border border-[#FF6B1A]/20">
              <span className="w-2 h-2 bg-[#FF6B1A] rounded-full animate-pulse"></span>
              Admissions Open 2024-25
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[60px] font-bold leading-tight mb-3"
          >
            <span className="text-white">Start Your Journey</span>
            <br />
            <span className="text-[#FF6B1A]">With Us</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[#A8C5E6] text-base sm:text-lg max-w-2xl mx-auto"
          >
            Join our community of learners and achieve academic excellence.
          </motion.p>
        </div>

        {/* Steps Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-12 lg:mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="relative group"
            >
              <div className="bg-[#1e4976]/20 backdrop-blur-sm border border-[#2d5f96]/30 rounded-2xl p-5 lg:p-6 h-full hover:bg-[#255488]/25 hover:border-[#3d6fa8]/40 transition-all duration-300">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#FF6B1A] w-12 h-12 lg:w-[52px] lg:h-[52px] rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-[#FF6B1A]/20"
                >
                  <step.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" strokeWidth={2.5} />
                </motion.div>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-[#5a8cc1]/40 text-2xl lg:text-3xl font-bold">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-white text-lg lg:text-xl font-bold mb-2">
                  {step.title}
                </h3>

                <p className="text-[#8aaed4] text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow connector */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2.5 transform -translate-y-1/2 z-10">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-[#2d5f96]/40"
                  >
                    <path
                      d="M9 18l6-6-6-6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Required Documents */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="bg-[#1e4976]/20 backdrop-blur-sm border border-[#2d5f96]/30 rounded-2xl p-6 lg:p-8"
          >
            <h2 className="text-white text-xl lg:text-2xl font-bold mb-5 lg:mb-6">
              Required Documents
            </h2>

            <div className="space-y-3.5">
              {documents.map((doc, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1.2 + index * 0.08 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-3 group cursor-pointer"
                >
                  <div className="w-5 h-5 rounded-full border-2 border-[#FF6B1A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#FF6B1A] transition-all duration-200">
                    <svg
                      className="w-3 h-3 text-[#FF6B1A] group-hover:text-white transition-colors duration-200"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-[#A8C5E6] text-sm lg:text-base group-hover:text-white transition-colors duration-200">
                    {doc}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Ready to Join */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col justify-center p-6 lg:p-0"
          >
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="text-white text-3xl lg:text-4xl font-bold mb-3 lg:mb-4"
            >
              Ready to Join?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="text-[#A8C5E6] text-sm lg:text-base leading-relaxed mb-6 lg:mb-8"
            >
              Take the first step towards a brighter future. Apply now for the
              upcoming academic session and become part of The Guiders family.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 lg:gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#FF6B1A] hover:bg-[#FF7A2E] text-white font-semibold text-sm lg:text-base px-6 lg:px-7 py-3 lg:py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-[#FF6B1A]/30"
              >
                Apply for Admission
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                whileTap={{ scale: 0.97 }}
                className="bg-transparent border-2 border-white text-white font-semibold text-sm lg:text-base px-6 lg:px-7 py-3 lg:py-3.5 rounded-lg hover:bg-white/5 transition-all duration-200"
              >
                Download Prospectus
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionSection;