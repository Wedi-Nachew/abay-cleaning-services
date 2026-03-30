"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const testimonials = [
    {
        quote: "Abay Cleaning is the partner we needed. Unmatched attention to detail, reliable teams, and results we can trust every week.",
        name: "Sarah M.",
        role: "Sr. Property Manager",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAi1BiiPeoA8_sjd1GTc4AFZEN2ePZI40CETCZWMSJuAeLFw4DXMbIRNKiOBEbT4-9IGbnRUKDXm83ppdjwnmAfSTocghOqOosh-jRFo75pEY3KVBv9MBGbLZqyTnqlBXiclQYp9ovGPeZ1ttW1TrRZLN9PUld7V6c_uLRg-f3zk9mkGYKLZXcVr263Ws-_B0jDGoAW2rkItcd_oY1zAlcsq7h9nPSZOebRFSAXErA9SXwWN6FfhiQGygKZhNRGrlmJBjzP2ZeIHoI",
    },
    {
        quote: "Their evening crew keeps our offices spotless without interrupting operations. By morning, everything is sanitized and ready for staff.",
        name: "David R.",
        role: "Operations Director",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAi1BiiPeoA8_sjd1GTc4AFZEN2ePZI40CETCZWMSJuAeLFw4DXMbIRNKiOBEbT4-9IGbnRUKDXm83ppdjwnmAfSTocghOqOosh-jRFo75pEY3KVBv9MBGbLZqyTnqlBXiclQYp9ovGPeZ1ttW1TrRZLN9PUld7V6c_uLRg-f3zk9mkGYKLZXcVr263Ws-_B0jDGoAW2rkItcd_oY1zAlcsq7h9nPSZOebRFSAXErA9SXwWN6FfhiQGygKZhNRGrlmJBjzP2ZeIHoI",
    },
    {
        quote: "From floor care to windows, their team is professional and dependable. Communication is clear and quality is consistently high.",
        name: "Angela T.",
        role: "Church Facility Coordinator",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=320&q=80",
    },
];

export function TestimonialSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    const showPrevious = () => {
        setActiveIndex((prev) =>
            prev === 0 ? testimonials.length - 1 : prev - 1,
        );
    };

    const showNext = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    const activeTestimonial = testimonials[activeIndex];

    return (
        <section className="accent-bg py-18 text-white">
            <div className="mx-auto max-w-350 px-4 md:px-6">
                <div className="flex flex-col items-start gap-12 md:gap-16 lg:flex-row">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{ duration: 0.4 }}
                    >
                        <Quote className="-mt-8 md:-mt-20 select-none h-12 w-12  md:h-30 md:w-30 leading-none opacity-65 italic" />
                    </motion.div>
                    <motion.div
                        className="flex-1"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                    >
                        <div className="overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    className="w-full"
                                    key={activeTestimonial.name}
                                    initial={{ opacity: 0, x: 36 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -36 }}
                                    transition={{
                                        duration: 0.35,
                                        ease: "easeOut",
                                    }}
                                >
                                    <blockquote className="mb-6 text-3xl font-black leading-[0.9] tracking-tighter uppercase md:text-5xl">
                                        &quot; {activeTestimonial.quote} &quot;
                                    </blockquote>

                                    <div className="flex items-center gap-6">
                                        <img
                                            alt={activeTestimonial.name}
                                            className="h-24 w-24"
                                            src={activeTestimonial.image}
                                        />
                                        <div>
                                            <p className="text-3xl font-bold uppercase">
                                                {activeTestimonial.name}
                                            </p>
                                            <p className="text-xl font-bold uppercase opacity-80">
                                                {activeTestimonial.role}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <motion.div
                            className="mt-8 flex items-center justify-between gap-6"
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.35, delay: 0.1 }}
                        >
                            <div className="flex items-center gap-3">
                                <button
                                    aria-label="Previous testimonial"
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/85 text-white transition-colors hover:bg-white hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                    onClick={showPrevious}
                                    type="button"
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>
                                <button
                                    aria-label="Next testimonial"
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/85 text-white transition-colors hover:bg-white hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                    onClick={showNext}
                                    type="button"
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </button>
                            </div>

                            <div
                                className="flex items-center gap-2"
                                aria-label="Testimonial slides"
                            >
                                {testimonials.map((item, index) => {
                                    const isActive = index === activeIndex;
                                    return (
                                        <button
                                            key={item.name}
                                            aria-label={`Show testimonial ${index + 1}`}
                                            aria-current={
                                                isActive ? "true" : "false"
                                            }
                                            className={`h-2.5 rounded-full transition-all ${
                                                isActive
                                                    ? "w-10 bg-white"
                                                    : "w-2.5 bg-white/45 hover:bg-white/70"
                                            }`}
                                            onClick={() =>
                                                setActiveIndex(index)
                                            }
                                            type="button"
                                        />
                                    );
                                })}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
