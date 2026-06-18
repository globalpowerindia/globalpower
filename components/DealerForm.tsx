"use client";
import React from 'react';
import Image from "next/image";

export default function DealerForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="bg-[#003459] flex flex-col lg:flex-row overflow-hidden">
      {/* Left: Form Side */}
      <div className="flex-1 p-8 lg:p-20">
        <h2 className="font-heading text-white text-3xl lg:text-[40px] uppercase mb-2">
          ENQUIRE NOW
        </h2>
        <p className="text-blue-200/70 font-manrope text-sm mb-10">
          Apply to become a dealer.
        </p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input 
            type="text" 
            placeholder="Full Name*" 
            className="bg-transparent border border-blue-900/50 p-3.5 text-white text-sm focus:border-white outline-none rounded transition-colors placeholder:text-blue-300/50" 
          />
          <input 
            type="text" 
            placeholder="Business Name*" 
            className="bg-transparent border border-blue-900/50 p-3.5 text-white text-sm focus:border-white outline-none rounded transition-colors placeholder:text-blue-300/50" 
          />
          <input 
            type="text" 
            placeholder="City/State*" 
            className="bg-transparent border border-blue-900/50 p-3.5 text-white text-sm focus:border-white outline-none rounded transition-colors placeholder:text-blue-300/50" 
          />
          
          <input 
            type="text" 
            placeholder="Business Type*" 
            className="bg-transparent border border-blue-900/50 p-3.5 text-white text-sm focus:border-white outline-none rounded transition-colors placeholder:text-blue-300/50" 
          />
          <input 
            type="tel" 
            placeholder="Phone Number*" 
            className="bg-transparent border border-blue-900/50 p-3.5 text-white text-sm focus:border-white outline-none rounded transition-colors placeholder:text-blue-300/50" 
          />
          <input 
            type="email" 
            placeholder="Email Address" 
            className="bg-transparent border border-blue-900/50 p-3.5 text-white text-sm focus:border-white outline-none rounded transition-colors placeholder:text-blue-300/50" 
          />
          
          <div className="md:col-span-3">
             <input 
               type="text" 
               placeholder="Years of Experience" 
               className="w-full bg-transparent border border-blue-900/50 p-3.5 text-white text-sm focus:border-white outline-none rounded transition-colors placeholder:text-blue-300/50" 
             />
          </div>
          
          <div className="md:col-span-3">
            <textarea 
              placeholder="Enter your requirements" 
              rows={5} 
              className="w-full bg-transparent border border-blue-900/50 p-3.5 text-white text-sm focus:border-white outline-none rounded transition-colors placeholder:text-blue-300/50 resize-none"
            ></textarea>
          </div>
          
          <button 
            type="submit"
            className="bg-[#d83a29] text-white font-black py-4 px-12 rounded-[4px] uppercase text-[12px] tracking-widest w-fit hover:bg-red-700 transition-all shadow-lg active:scale-95"
          >
            APPLY NOW
          </button>
        </form>
      </div>

      {/* Right: Image Side */}
      <div className="w-full lg:w-[45%] h-[400px] lg:h-auto relative">
        <Image
          src="/man-with-grinder.jpg"
          fill
          className="object-cover"
          alt="Become a dealer"
          sizes="(max-width: 1024px) 100vw, 45vw"
        />
      </div>
    </section>
  );
}