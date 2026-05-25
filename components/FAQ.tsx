'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const faqs = [
    {
        q: 'What carpenter services do you provide?',
        a: 'We provide luxury interiors, modular kitchens, wardrobes, TV panels, office furniture, wooden staircases, and custom furniture.'
    },
    {
        q: 'Do you provide custom furniture?',
        a: 'Yes, we create fully customized furniture based on your requirements.'
    },
    {
        q: 'How much time does a project take?',
        a: 'Project timing depends on the design and size, but we ensure timely delivery.'
    },
    {
        q: 'Do you provide free consultation?',
        a: 'Yes, we provide free consultation and project estimation.'
    }
]

export default function FAQ() {

    const [active, setActive] = useState<number | null>(0)

    return (
        <section className="relative py-32 px-6 overflow-hidden">
            <img
                src="/images/faq-bg.png"
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/30 to-white/60" />
            <div className="relative z-10 max-w-5xl mx-auto">

                <div className="text-center mb-20">

                    <p className="uppercase tracking-[6px] text-orange-500">
                        FAQs
                    </p>

                    <h2 className="text-6xl font-black mt-5 text-[#111]">
                        Frequently Asked
                        <span className="gradient-text"> Questions</span>
                    </h2>
                </div>

                <div className="space-y-6">

                    {faqs.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-[30px] overflow-hidden shadow-lg"
                        >

                            <button
                                onClick={() => setActive(active === i ? null : i)}
                                className="w-full flex justify-between items-center text-left px-8 py-7"
                            >
                                <h3 className="text-2xl font-semibold text-[#111]">
                                    {item.q}
                                </h3>

                                <span className="text-3xl text-orange-500">
                                    {active === i ? '-' : '+'}
                                </span>
                            </button>

                            {active === i && (
                                <div className="px-8 pb-8 text-gray-600 leading-8 text-lg">
                                    {item.a}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}