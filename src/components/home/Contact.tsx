'use client';

import { useState } from 'react';
import {
  FiUser,
  FiMail,
  FiMessageSquare,
  FiSend,
  FiPhone,
  FiChevronRight,
  FiMapPin,
} from 'react-icons/fi';
import {
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
} from 'react-icons/fa';

export default function Contact() {
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section id="contact" className="relative bg-white py-24 overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-emerald-700/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] rounded-full bg-teal-600/10 blur-3xl" />
        {/* Dotted grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="flex items-center gap-2 mb-3">
          <FiMapPin className="text-emerald-400" size={14} />
          <span className="text-emerald-400 text-xs font-semibold uppercase tracking-widest">
            Contact Us
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ── LEFT: Roadmap placeholder ── */}
          <div className="hidden lg:flex flex-col justify-center h-full min-h-[540px] rounded-3xl border border-gray-200 bg-gray-50 p-10 relative overflow-hidden">
            {/* Decorative top-right glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="flex flex-col gap-2 mb-8">
              <span className="text-emerald-600 text-xs font-semibold uppercase tracking-widest">
                Coming soon
              </span>
              <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                Your Safari<br />
                <span className="text-emerald-600">Journey</span> Roadmap
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mt-1 max-w-xs">
                We&apos;re crafting an interactive step-by-step guide to planning your perfect Yala safari — from inquiry to the wild.
              </p>
            </div>

            {/* Mock roadmap steps */}
            <ol className="relative flex flex-col gap-0">
              {[
                { step: '01', label: 'Reach Out', desc: 'Send us a message or call directly.' },
                { step: '02', label: 'Plan Together', desc: 'Our guides tailor a package for you.' },
                { step: '03', label: 'Book Your Safari', desc: 'Secure your dates with a simple deposit.' },
                { step: '04', label: 'Experience the Wild', desc: 'Arrive and let the adventure begin.' },
              ].map((item, i, arr) => (
                <li key={item.step} className="flex gap-4 items-start relative">
                  {/* Connector line */}
                  {i < arr.length - 1 && (
                    <div className="absolute left-[18px] top-9 w-0.5 h-full bg-white/10" />
                  )}
                  {/* Step circle */}
                  <div className="relative z-10 flex-shrink-0 w-9 h-9 rounded-full bg-emerald-800/70 border border-emerald-500/40 flex items-center justify-center">
                    <span className="text-emerald-300 text-[10px] font-bold">{item.step}</span>
                  </div>
                  <div className="pb-8">
                    <p className="text-gray-900 font-semibold text-sm">{item.label}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* ── RIGHT: Contact form + socials ── */}
          <div className="flex flex-col gap-6">
            {/* Main glass card */}
            <div className="rounded-3xl border border-gray-200 bg-white p-8 sm:p-10 shadow">
              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl font-bold text-[#034d27] mb-1">
                Let&apos;s Get <span className="text-[#034d27]">Started</span>
              </h2>
              <p className="text-gray-600 text-sm mb-8">
                Tell us about your dream safari we&apos;ll handle the rest.
              </p>

              {/* Form */}
              <form className="flex flex-col gap-5" noValidate>
                {/* Name & Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-widest">
                      Full Name
                    </label>
                    <div
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 border bg-gray-50 transition-all duration-200 ${
                        focused === 'name'
                          ? 'border-emerald-400 ring-2 ring-emerald-400/20'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <FiUser
                        size={15}
                        className={focused === 'name' ? 'text-emerald-400' : 'text-gray-400'}
                      />
                      <input
                        type="text"
                        placeholder="John Doe"
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                        className="bg-transparent text-gray-900 placeholder-gray-400 text-sm w-full outline-none"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-widest">
                      Email Address
                    </label>
                    <div
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 border bg-gray-50 transition-all duration-200 ${
                        focused === 'email'
                          ? 'border-emerald-400 ring-2 ring-emerald-400/20'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <FiMail
                        size={15}
                        className={focused === 'email' ? 'text-emerald-400' : 'text-gray-400'}
                      />
                      <input
                        type="email"
                        placeholder="john@example.com"
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                        className="bg-transparent text-gray-900 placeholder-gray-400 text-sm w-full outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-widest">
                    Your Message
                  </label>
                  <div
                    className={`flex gap-3 rounded-xl px-4 py-3 border bg-gray-50 transition-all duration-200 ${
                      focused === 'message'
                        ? 'border-emerald-400 ring-2 ring-emerald-400/20'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <FiMessageSquare
                      size={15}
                      className={`mt-0.5 flex-shrink-0 ${focused === 'message' ? 'text-emerald-400' : 'text-gray-400'}`}
                    />
                    <textarea
                      rows={4}
                      placeholder="Tell us your preferred dates, group size, and any special requests…"
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      className="bg-transparent text-gray-900 placeholder-gray-400 text-sm w-full outline-none resize-none"
                    />
                  </div>
                </div>

                {/* Send button */}
                <button
                  type="submit"
                  className="group flex items-center justify-center gap-2.5 bg-[#034d27] hover:bg-[#09522f] text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition transform duration-150 hover:-translate-y-0.5 active:scale-95"
                >
                  <FiSend size={15} />
                  <span>Send Message</span>
                  <FiChevronRight
                    size={15}
                    className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                  />
                </button>
              </form>
            </div>

            {/* Socials + phone card */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow flex flex-col gap-5">
              {/* Phone — top */}
              <a
                href="tel:+94771234567"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/15 transition-colors">
                  <FiPhone size={16} className="text-white/80" />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase tracking-widest font-semibold">Call us</p>
                  <p className="text-gray-900 font-semibold text-sm tracking-wide group-hover:text-emerald-600 transition-colors">
                    +94 77 123 4567
                  </p>
                </div>
              </a>

              <div className="border-t border-white/8" />

              {/* WhatsApp — highlighted */}
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl px-5 py-4 hover:bg-[#25D366]/20 hover:border-[#25D366]/50 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
                  <FaWhatsapp size={20} className="text-[#25D366]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#25D366] text-xs font-semibold uppercase tracking-widest">WhatsApp</p>
                  <p className="text-gray-900 font-semibold text-sm truncate">@zafariyala</p>
                </div>
                <span className="text-[10px] text-[#25D366] font-semibold bg-[#25D366]/15 px-2.5 py-1 rounded-full border border-[#25D366]/25 flex-shrink-0">
                  Chat Now
                </span>
              </a>

              {/* Facebook + Instagram row */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://facebook.com/zafariyala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 hover:bg-gray-100 hover:border-gray-300 transition-all duration-200 group min-w-0"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#1877F2]/20 flex items-center justify-center flex-shrink-0">
                    <FaFacebook size={16} className="text-[#1877F2]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">Facebook</p>
                    <p className="text-gray-900 text-xs font-semibold truncate group-hover:text-blue-400 transition-colors">
                      @zafariyala
                    </p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/zafariyala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 hover:bg-gray-100 hover:border-gray-300 transition-all duration-200 group min-w-0"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-orange-400/20 flex items-center justify-center flex-shrink-0">
                    <FaInstagram size={16} className="text-pink-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">Instagram</p>
                    <p className="text-gray-900 text-xs font-semibold truncate group-hover:text-pink-400 transition-colors">
                      @zafariyala
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
