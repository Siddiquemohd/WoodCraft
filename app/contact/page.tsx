'use client'

import { motion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter
} from 'lucide-react'

export default function ContactPage() {
  return (
    <main className="bg-[#f8f6f1] overflow-hidden">

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden px-6">

        {/* Background */}
        <img
          src="/images/contact-banner.png"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Glow Effects */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-400/20 blur-[140px] rounded-full" />

        {/* Content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="uppercase tracking-[6px] text-orange-400 mb-6"
          >
            Contact Us
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-black text-white leading-tight"
          >
            Let’s Build Your
            <span className="gradient-text"> Dream </span>
            Interior
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-200 text-xl leading-10 mt-10"
          >
            Contact WoodCraft today for premium carpenter
            services, luxury interiors, modular kitchens,
            and modern custom furniture solutions.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-6">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-orange-500 mb-5">
              Get In Touch
            </p>

            <h2 className="text-5xl md:text-6xl font-black text-[#111] leading-tight">
              We’re Ready To
              <span className="gradient-text"> Transform </span>
              Your Space
            </h2>

            <p className="text-gray-600 text-xl leading-10 mt-10">
              Whether you need premium furniture,
              modular kitchens, luxury interiors,
              or complete woodwork solutions,
              our expert team is here to help.
            </p>

            {/* Contact Cards */}
            <div className="space-y-6 mt-12">

              {[
                {
                  icon: Phone,
                  title: 'Phone Number',
                  value: '+91 98765 43210'
                },
                {
                  icon: Mail,
                  title: 'Email Address',
                  value: 'info@woodcraft.com'
                },
                {
                  icon: MapPin,
                  title: 'Office Address',
                  value: 'Mumbai, Maharashtra, India'
                },
                {
                  icon: Clock,
                  title: 'Working Hours',
                  value: 'Mon - Sat : 9AM - 7PM'
                },
              ].map((item, i) => {

                const Icon = item.icon

                return (
                  <motion.div
                    key={i}
                    whileHover={{
                      y: -5,
                      scale: 1.02
                    }}
                    className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[30px] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.08)] flex items-center gap-6"
                  >

                    <div className="w-16 h-16 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-lg">
                      <Icon className="w-7 h-7" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#111]">
                        {item.title}
                      </h3>

                      <p className="text-gray-600 mt-2">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Social Media */}
            <div className="flex gap-5 mt-12">

              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -5,
                    scale: 1.1
                  }}
                  className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center text-orange-500 cursor-pointer"
                >
                  <Icon className="w-7 h-7" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >

            {/* Glow */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-orange-300/20 blur-[120px] rounded-full" />

            <div className="relative bg-white/80 backdrop-blur-2xl border border-white/50 rounded-[40px] p-10 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

              <h3 className="text-4xl font-black text-[#111]">
                Send Us Message
              </h3>

              <p className="text-gray-600 mt-5 leading-8">
                Fill out the form below and our team
                will contact you shortly.
              </p>

              <form className="space-y-6 mt-10">

                <div className="grid md:grid-cols-2 gap-6">

                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full h-16 px-6 rounded-2xl bg-[#f8f6f1] border border-gray-200 outline-none focus:border-orange-500 transition"
                  />

                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full h-16 px-6 rounded-2xl bg-[#f8f6f1] border border-gray-200 outline-none focus:border-orange-500 transition"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full h-16 px-6 rounded-2xl bg-[#f8f6f1] border border-gray-200 outline-none focus:border-orange-500 transition"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full h-16 px-6 rounded-2xl bg-[#f8f6f1] border border-gray-200 outline-none focus:border-orange-500 transition"
                />

                <textarea
                  rows={6}
                  placeholder="Write Your Message..."
                  className="w-full p-6 rounded-2xl bg-[#f8f6f1] border border-gray-200 outline-none focus:border-orange-500 transition resize-none"
                />

                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-2xl text-xl font-semibold hover:scale-[1.02] transition-all shadow-[0_10px_40px_rgba(249,115,22,0.4)]">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="pb-32 px-6">

        <div className="max-w-7xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.12)]"
          >

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18..."
              className="w-full h-[600px] border-0"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>
    </main>
  )
}