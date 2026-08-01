"use client";
import React from "react";

export default function Hero() {
  return (
    <div className="relative min-h-screen font-sans bg-white overflow-hidden">
      {/* Navbar */}
      <header className="absolute top-0 left-0 w-full z-50 bg-white shadow-sm px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-[#12b981] text-3xl font-bold">
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M19 11h-5V6h-4v5H5v4h5v5h4v-5h5v-4z"></path></svg>
          </div>
          <div className="leading-[1.1]">
            <span className="font-extrabold text-[#1a2b4c] text-2xl tracking-tight block">NEXORA</span>
            <span className="text-[10px] font-bold text-gray-500 tracking-widest block uppercase">Pharmaceuticals</span>
          </div>
        </div>

        {/* Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-bold text-[#1a2b4c]">
          <a href="#" className="text-[#12b981] border-b-[3px] border-[#12b981] pb-1">Home</a>
          <a href="#" className="hover:text-[#12b981] transition-colors pb-1">About Us</a>
          <a href="#" className="hover:text-[#12b981] transition-colors pb-1">Therapeutic Areas</a>
          <a href="#" className="hover:text-[#12b981] transition-colors pb-1">Products</a>
          <a href="#" className="hover:text-[#12b981] transition-colors pb-1">R&D</a>
          <a href="#" className="hover:text-[#12b981] transition-colors pb-1">Investors</a>
          <a href="#" className="hover:text-[#12b981] transition-colors pb-1">Contact Us</a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className="w-10 h-10 rounded-full border-2 border-gray-100 flex items-center justify-center text-gray-600 hover:text-[#12b981] hover:border-[#12b981] transition-all bg-gray-50/50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
          <button className="w-10 h-10 rounded-full border-2 border-gray-100 flex items-center justify-center text-gray-600 hover:text-[#12b981] hover:border-[#12b981] transition-all bg-gray-50/50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </button>
          <button className="bg-[#12b981] hover:bg-[#0e8a76] text-white px-7 py-3 rounded-lg text-[15px] font-bold shadow-md shadow-[#12b981]/20 transition-all ml-2">
            Partner With Us
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative pt-[100px] min-h-[90vh] flex items-center bg-[#eef5fa]">
        
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2000')] bg-cover bg-right lg:bg-center opacity-80 mix-blend-multiply"></div>
          {/* Gradient Overlay for Text Readability - Fades from white on left to transparent on right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#eef5fa] via-[#eef5fa]/90 to-transparent w-full md:w-[70%]"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-12">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 lg:pr-10">
            <h1 className="text-5xl md:text-[68px] font-extrabold leading-[1.05] text-[#1a2b4c] tracking-tight mb-2">
              Driven by Science.
            </h1>
            <h1 className="text-5xl md:text-[68px] font-extrabold leading-[1.05] text-[#12b981] tracking-tight mb-6">
              Focused on Life.
            </h1>
            
            <p className="text-[#3b4c6b] text-[18px] leading-relaxed mb-10 max-w-lg font-medium">
              Nexora Pharmaceuticals is committed to discovering, developing, and delivering innovative medicines that improve lives around the world.
            </p>

            <div className="flex flex-wrap items-center gap-5 mb-14">
              <button className="bg-[#12b981] hover:bg-[#0e8a76] text-white px-8 py-4 rounded-xl text-[16px] font-bold shadow-xl shadow-[#12b981]/30 transition-all flex items-center gap-2">
                Explore Our Solutions 
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </button>
              
              <button className="bg-white border-2 border-gray-200 hover:border-[#12b981] text-[#1a2b4c] hover:text-[#12b981] px-6 py-3.5 rounded-xl text-[16px] font-bold shadow-sm transition-all flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#f0fbf7] text-[#12b981] border border-[#12b981]/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>
                </div>
                Watch Video
              </button>
            </div>

            {/* Avatars & Stats */}
            <div className="flex items-center gap-5">
              <div className="flex -space-x-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-[3px] border-white bg-gray-200 overflow-hidden relative shadow-sm">
                    <img src={`https://i.pravatar.cc/100?img=${i + 40}`} alt="avatar" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-[24px] font-extrabold text-[#1a2b4c] leading-none mb-1">75K+</div>
                <div className="text-[13px] font-bold text-gray-500 leading-tight">
                  Healthcare Professionals<br/>Trust Us
                </div>
              </div>
            </div>
          </div>

          {/* Right Floating Card */}
          <div className="lg:col-span-4 lg:col-start-9 relative mt-12 lg:mt-0">
             <div className="bg-white rounded-3xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 w-full max-w-[340px] ml-auto">
                <div className="flex flex-col">
                  
                  {/* Feature 1 */}
                  <div className="flex items-center gap-5 p-5 border-b border-gray-100 hover:bg-gray-50 transition-colors rounded-t-2xl cursor-pointer group">
                    <div className="w-12 h-12 rounded-xl bg-[#f4f7fc] text-[#1a2b4c] group-hover:bg-[#12b981] group-hover:text-white transition-colors flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                    </div>
                    <div>
                      <h4 className="text-[16px] font-extrabold text-[#1a2b4c]">Innovative</h4>
                      <p className="text-[14px] text-gray-500 font-semibold">Research</p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="flex items-center gap-5 p-5 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group">
                    <div className="w-12 h-12 rounded-xl bg-[#f4f7fc] text-[#1a2b4c] group-hover:bg-[#12b981] group-hover:text-white transition-colors flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                    </div>
                    <div>
                      <h4 className="text-[16px] font-extrabold text-[#1a2b4c]">Quality</h4>
                      <p className="text-[14px] text-gray-500 font-semibold">Assurance</p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="flex items-center gap-5 p-5 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group">
                    <div className="w-12 h-12 rounded-xl bg-[#f4f7fc] text-[#1a2b4c] group-hover:bg-[#12b981] group-hover:text-white transition-colors flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                    </div>
                    <div>
                      <h4 className="text-[16px] font-extrabold text-[#1a2b4c]">Global</h4>
                      <p className="text-[14px] text-gray-500 font-semibold">Reach</p>
                    </div>
                  </div>

                  {/* Feature 4 */}
                  <div className="flex items-center gap-5 p-5 hover:bg-gray-50 transition-colors rounded-b-2xl cursor-pointer group">
                    <div className="w-12 h-12 rounded-xl bg-[#f4f7fc] text-[#1a2b4c] group-hover:bg-[#12b981] group-hover:text-white transition-colors flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                    </div>
                    <div>
                      <h4 className="text-[16px] font-extrabold text-[#1a2b4c]">Patient</h4>
                      <p className="text-[14px] text-gray-500 font-semibold">Commitment</p>
                    </div>
                  </div>

                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
