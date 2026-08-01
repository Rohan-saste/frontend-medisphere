"use client";
import React from "react";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#e0f2f5] p-4 md:p-8 flex items-center justify-center font-sans relative overflow-hidden">
      {/* Main Card Container */}
      <div className="max-w-[1400px] w-full min-h-[85vh] bg-white/70 backdrop-blur-2xl rounded-[3rem] border border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative flex flex-col">
        
        {/* Navigation */}
        <nav className="flex items-center justify-between px-8 md:px-12 py-6 z-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#5abcb4] rounded-xl flex items-center justify-center text-white text-2xl shadow-sm">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 11h-5V6h-4v5H5v4h5v5h4v-5h5v-4z"></path></svg>
            </div>
            <span className="font-extrabold text-gray-800 text-lg leading-tight tracking-tight">
              CAREPLUS<br/>MEDICAL
            </span>
          </div>
          
          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-10 text-sm font-semibold text-gray-500">
            <a href="#" className="text-[#5abcb4]">Home</a>
            <a href="#" className="hover:text-[#5abcb4] transition-colors">Services</a>
            <a href="#" className="hover:text-[#5abcb4] transition-colors">Departments</a>
            <a href="#" className="hover:text-[#5abcb4] transition-colors">Doctors</a>
            <a href="#" className="hover:text-[#5abcb4] transition-colors">Contact</a>
          </div>

          {/* Nav Button */}
          <button className="hidden md:block bg-[#5abcb4] hover:bg-[#4ea59e] text-white px-7 py-3 rounded-full text-sm font-semibold transition-all shadow-lg shadow-[#5abcb4]/30">
            Book Appointment
          </button>
        </nav>

        {/* Hero Content */}
        <div className="flex-1 relative flex flex-col lg:flex-row items-center px-8 md:px-12 pb-32 pt-10">
          
          {/* Left Text */}
          <div className="z-10 w-full lg:w-1/2 space-y-6 lg:pr-10">
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#1f2937] leading-[1.1] tracking-tight">
              Your Health,<br />Our Priority
            </h1>
            <p className="text-gray-500 text-lg md:text-xl font-medium max-w-md">
              Compassionate Care for You and Your Family
            </p>
          </div>

          {/* Right Image (Background position for layout) */}
          <div className="absolute right-0 bottom-0 top-0 w-full lg:w-3/5 z-0 hidden lg:block opacity-90 rounded-br-[3rem] overflow-hidden">
             {/* Gradient overlay to blend left side */}
             <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent z-10"></div>
             {/* Placeholder Medical Image */}
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1638202371092-2253381e4bd5?q=80&w=1200')] bg-cover bg-left-top"></div>
          </div>
        </div>

        {/* Floating Appointment Card */}
        <div className="absolute -bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 w-[95%] md:w-11/12 max-w-5xl bg-white/50 backdrop-blur-xl border border-white shadow-[0_20px_40px_rgba(0,0,0,0.08)] rounded-3xl p-6 md:p-8 z-30">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-2">Department</label>
              <div className="relative">
                <select className="w-full appearance-none bg-white border-0 text-gray-600 py-3.5 px-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5abcb4] shadow-sm font-medium">
                  <option>Department</option>
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Pediatrics</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-2">Doctor</label>
              <div className="relative">
                <select className="w-full appearance-none bg-white border-0 text-gray-600 py-3.5 px-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5abcb4] shadow-sm font-medium">
                  <option>Doctor</option>
                  <option>Dr. Smith</option>
                  <option>Dr. Jane</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-2">Date</label>
              <div className="relative">
                <input type="text" placeholder="Date picker" className="w-full bg-white border-0 text-gray-600 py-3.5 px-10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5abcb4] shadow-sm font-medium" />
                <div className="absolute inset-y-0 left-0 flex items-center px-4 pointer-events-none text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                </div>
              </div>
            </div>

            <div>
              <button className="w-full bg-[#5abcb4] hover:bg-[#4ea59e] text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-[#5abcb4]/40 transition-all">
                Book Now
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
