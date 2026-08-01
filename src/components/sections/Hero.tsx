"use client";
import React from "react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-[#f4f9fc] overflow-hidden font-sans">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent z-10 w-full lg:w-3/4"></div>
        {/* Medical / Lab Placeholder Image */}
        <div className="absolute right-0 top-0 w-full lg:w-[60%] h-full bg-[url('https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200')] bg-cover bg-center mix-blend-multiply opacity-70"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 md:px-12 py-5 bg-white/70 backdrop-blur-md border-b border-gray-100 shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="text-[#0ea5e9] w-10 h-10 flex items-center justify-center">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M19 11h-5V6h-4v5H5v4h5v5h4v-5h5v-4z"></path></svg>
          </div>
          <div className="leading-tight">
            <span className="font-black text-[#1e3a8a] text-2xl tracking-tighter block">NEXORA</span>
            <span className="text-[10px] font-bold text-gray-500 tracking-[0.2em] block uppercase">Pharmaceuticals</span>
          </div>
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center gap-8 text-[15px] font-bold text-[#1e3a8a]">
          <a href="#" className="relative text-[#0ea5e9]">
            Home
            <span className="absolute -bottom-[22px] left-0 w-full h-[3px] bg-[#0ea5e9] rounded-t-full"></span>
          </a>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">About Us</a>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">Therapeutic Areas</a>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">Products</a>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">R&D</a>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">Investors</a>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">Contact Us</a>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button className="text-[#1e3a8a] hover:text-[#0ea5e9] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
          <button className="text-[#1e3a8a] hover:text-[#0ea5e9] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
          </button>
          <button className="bg-[#10b981] hover:bg-[#059669] text-white px-7 py-3 rounded-xl text-sm font-bold transition-all shadow-[0_8px_20px_rgba(16,185,129,0.3)] hover:-translate-y-0.5">
            Partner With Us
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pt-24 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-90px)]">
        
        {/* Left Text Column */}
        <div className="lg:col-span-7 space-y-10">
          <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-black leading-[1.05] tracking-tight text-[#1e3a8a]">
            Driven by Science.<br />
            <span className="text-[#10b981]">Focused on Life.</span>
          </h1>
          
          <p className="text-gray-600 text-lg md:text-xl max-w-lg leading-relaxed font-semibold">
            Nexora Pharmaceuticals is committed to discovering, developing, and delivering innovative medicines that improve lives around the world.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button className="bg-[#10b981] hover:bg-[#059669] text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-[0_10px_25px_rgba(16,185,129,0.3)] hover:-translate-y-1 flex items-center gap-3 text-lg">
              Explore Our Solutions
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
            <button className="bg-white border-2 border-gray-200 text-[#1e3a8a] hover:border-[#10b981] px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-3 text-lg hover:-translate-y-1 shadow-sm">
              <div className="w-7 h-7 rounded-full bg-[#ecfdf5] flex items-center justify-center text-[#10b981]">
                <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>
              </div>
              Watch Video
            </button>
          </div>

          <div className="pt-6 flex items-center gap-5">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-[3px] border-white bg-gray-200 overflow-hidden shadow-sm">
                  <img src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="Healthcare Professional" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div>
              <p className="font-black text-[#1e3a8a] text-2xl leading-none">75K+</p>
              <p className="text-sm font-bold text-gray-500 mt-0.5">Healthcare Professionals</p>
              <p className="text-xs font-semibold text-gray-400">Trust Us</p>
            </div>
          </div>
        </div>

        {/* Right Info Card */}
        <div className="lg:col-span-5 lg:col-start-9 flex justify-end lg:-mr-10">
          <div className="bg-white/95 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 w-full max-w-[340px] space-y-7">
            
            <div className="flex items-center gap-5 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#f4f9fc] text-[#0ea5e9] flex items-center justify-center group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-300">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a8a] text-lg">Innovative</h4>
                <p className="text-sm font-semibold text-gray-500">Research</p>
              </div>
            </div>

            <div className="w-full h-[2px] bg-gray-50"></div>

            <div className="flex items-center gap-5 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#f4f9fc] text-[#0ea5e9] flex items-center justify-center group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-300">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a8a] text-lg">Quality</h4>
                <p className="text-sm font-semibold text-gray-500">Assurance</p>
              </div>
            </div>

            <div className="w-full h-[2px] bg-gray-50"></div>

            <div className="flex items-center gap-5 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#f4f9fc] text-[#0ea5e9] flex items-center justify-center group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-300">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a8a] text-lg">Global</h4>
                <p className="text-sm font-semibold text-gray-500">Reach</p>
              </div>
            </div>

            <div className="w-full h-[2px] bg-gray-50"></div>

            <div className="flex items-center gap-5 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#f4f9fc] text-[#0ea5e9] flex items-center justify-center group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-300">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a8a] text-lg">Patient</h4>
                <p className="text-sm font-semibold text-gray-500">Commitment</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
