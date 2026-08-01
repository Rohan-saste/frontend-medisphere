"use client";
import React from "react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-[#070b0d] text-white overflow-hidden font-sans">
      
      {/* Background Grid & Glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-[30%] right-[5%] w-[500px] h-[500px] bg-[#00ffcc] opacity-10 blur-[150px] rounded-full pointer-events-none"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 md:px-16 py-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00ffcc] shadow-[0_0_12px_#00ffcc]"></div>
          <span className="font-black text-2xl tracking-tight block">Medisphere</span>
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center gap-12 text-sm font-semibold text-gray-400">
          <a href="#" className="relative text-white">
            Home
            <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#00ffcc]"></span>
          </a>
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">How it Works</a>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors">Login</a>
          <button className="bg-[#00ffcc] hover:bg-[#00e6b8] text-[#070b0d] px-7 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_25px_rgba(0,255,204,0.25)] hover:shadow-[0_0_35px_rgba(0,255,204,0.4)] hover:-translate-y-0.5">
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-16 pt-20 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-100px)]">
        
        {/* Left Text Column */}
        <div className="space-y-10">
          
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#00ffcc]/20 bg-[#00ffcc]/10 text-[#00ffcc] text-xs font-bold tracking-[0.2em] uppercase">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"></path></svg>
            AI-POWERED HEALTHCARE
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-[6.5rem] font-black leading-[1.05] tracking-tight">
            <span className="text-white block drop-shadow-lg">Your Health,</span>
            <span className="text-[#00ffcc] block mt-1 drop-shadow-[0_0_20px_rgba(0,255,204,0.3)]">Understood</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed font-medium">
            Instant AI diagnosis, medicine guidance, hospital locator and a medical chatbot — all in one platform built for India.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-4">
            <button className="bg-[#00ffcc] hover:bg-[#00e6b8] text-[#070b0d] px-8 py-4 rounded-full font-bold transition-all shadow-[0_0_25px_rgba(0,255,204,0.3)] flex items-center gap-2 hover:-translate-y-1">
              Get Started Free
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </button>
            <button className="bg-transparent border border-white/10 hover:border-white/30 hover:bg-white/5 text-white px-8 py-4 rounded-full font-bold transition-all hover:-translate-y-1">
              I have an account
            </button>
          </div>

          <div className="pt-16 grid grid-cols-3 gap-8 md:gap-12 border-t border-white/5 w-max">
            <div>
              <p className="text-3xl md:text-5xl font-black text-white">5-7M+</p>
              <p className="text-sm text-gray-500 mt-2 font-medium">Patients</p>
            </div>
            <div>
              <p className="text-3xl md:text-5xl font-black text-white">14</p>
              <p className="text-sm text-gray-500 mt-2 font-medium">Diseases covered</p>
            </div>
            <div>
              <p className="text-3xl md:text-5xl font-black text-white">98%</p>
              <p className="text-sm text-gray-500 mt-2 font-medium">Accuracy</p>
            </div>
          </div>
        </div>

        {/* Right Info Cards & Glowing Elements */}
        <div className="relative h-full min-h-[500px] flex items-center justify-center lg:justify-end mt-12 lg:mt-0">
          
          {/* Concentric Circles & Glow */}
          <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 rounded-full bg-[#00ffcc] opacity-60 blur-[60px]"></div>
          
          <div className="absolute right-[5%] top-1/2 -translate-y-1/2 flex items-center justify-center z-0">
             <div className="w-[300px] h-[300px] rounded-full border border-white/10 absolute"></div>
             <div className="w-[450px] h-[450px] rounded-full border border-white/10 absolute"></div>
             <div className="w-[600px] h-[600px] rounded-full border border-[#00ffcc]/10 absolute hidden md:block"></div>
             {/* Center Plus */}
             <div className="text-white/80 text-8xl font-light">+</div>
          </div>

          {/* Cards Container */}
          <div className="relative z-10 w-full max-w-[340px] md:max-w-md space-y-6 lg:mr-10">
            
            {/* Card 1 */}
            <div className="bg-[#0c141c]/90 backdrop-blur-xl border border-white/5 p-5 md:p-6 rounded-2xl flex items-center gap-5 shadow-2xl transform translate-x-[-2rem] md:translate-x-[-4rem] hover:border-[#00ffcc]/30 transition-colors cursor-default">
              <div className="w-14 h-14 rounded-xl bg-[#0a2024] border border-[#00ffcc]/30 flex items-center justify-center text-[#00ffcc] shadow-[0_0_15px_rgba(0,255,204,0.2)]">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">AI Diagnosis</h4>
                <p className="text-xs font-medium text-gray-400 mt-1">Real-time analysis</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0c141c]/90 backdrop-blur-xl border border-white/5 p-5 md:p-6 rounded-2xl flex items-center gap-5 shadow-2xl transform translate-x-[2rem] hover:border-[#00ffcc]/30 transition-colors cursor-default">
              <div className="w-14 h-14 rounded-xl bg-[#0a2024] border border-[#00ffcc]/30 flex items-center justify-center text-[#00ffcc] shadow-[0_0_15px_rgba(0,255,204,0.2)]">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">Hospital Locator</h4>
                <p className="text-xs font-medium text-gray-400 mt-1">Verified facilities</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0c141c]/90 backdrop-blur-xl border border-white/5 p-5 md:p-6 rounded-2xl flex items-center gap-5 shadow-2xl transform translate-x-[6rem] hover:border-[#00ffcc]/30 transition-colors cursor-default">
              <div className="w-14 h-14 rounded-xl bg-[#0a2024] border border-[#00ffcc]/30 flex items-center justify-center text-[#00ffcc] shadow-[0_0_15px_rgba(0,255,204,0.2)]">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">Medicine Guide</h4>
                <p className="text-xs font-medium text-gray-400 mt-1">Dosage & interactions</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
