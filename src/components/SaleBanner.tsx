"use client";

import Link from "next/link";

export function SaleBanner() {
  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-r from-white via-gray-100 to-white">
      
      {/* Soft Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,192,203,0.25),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(173,216,230,0.2),transparent_50%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 flex flex-col lg:flex-row items-center justify-between gap-10">
        
        {/* LEFT TEXT */}
        <div className="max-w-xl text-gray-800">
          <p className="uppercase tracking-widest text-sm text-pink-500">
            Limited Time Offer
          </p>

          <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
            Summer Sale is Here 
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Enjoy up to <span className="text-pink-500 font-semibold">50% OFF</span>{" "}
            on our latest collection. Fresh style, perfect comfort.
          </p>

          {/* CTA */}
          <div className="mt-8 flex gap-4 flex-wrap">
            <Link
              href="/sales"
              className="px-8 py-3 rounded-full bg-[#ff3e90] text-white font-semibold shadow-lg hover:scale-105 transition"
            >
              Shop Now
            </Link>

            <Link
              href="/mens"
              className="px-6 py-3 rounded-full border border-gray-300 text-gray-800 hover:bg-gray-100 transition"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE CARD */}
        <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px]">
          <div className="absolute inset-0 rounded-3xl bg-white/80 backdrop-blur-xl border border-gray-200 shadow-lg" />

          <div className="absolute inset-0 flex items-center justify-center text-center px-6">
            <div>
              <p className="text-sm text-gray-500">Special Deal</p>
              <h3 className="text-3xl font-bold mt-2 text-gray-800">50% OFF</h3>
              <p className="text-xs text-gray-400 mt-2">
                On selected products
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}