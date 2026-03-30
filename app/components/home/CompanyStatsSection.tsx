"use client";

import Image from "next/image";
import { motion } from "motion/react";

const stats = [
    { value: "50", label: "Point Checklist" },
    { value: "1K+", label: "Returning Customers" },
    { value: "2K+", label: "Completed Projects" },
    { value: "100%", label: "Satisfaction Guarantee" },
];

const highlights = [
    {
        title: "Quality Cleaning at a Reasonable Cost",
        description:
            "Professional cleaning is our livelihood. We believe in providing superior cleaning at a fair price.",
    },
    {
        title: "Professional, Honest and Dependable Staff",
        description:
            "We offer thorough, efficient, and compliant cleaning services for medical facilities. We will leave your facility disinfected, sanitized, and deodorized for the next business day.",
    },
    {
        title: "Fully Satisfied Office and Church Clients",
        description:
            "Much of our business has come from referrals of current satisfied customers.",
    },
    {
        title: "Total Customer Satisfaction is Guaranteed",
        description:
            "We're not happy with our work until you are. All services are 100% guaranteed.",
    },
];

export function CompanyStatsSection() {
    return (
        <section className="">
            <div className="relative overflow-hidden">
                <Image
                    alt="Abay team performing detailed commercial cleaning"
                    className="object-cover"
                    fill
                    src="/hero-bg.jpg"
                />
                <div className="absolute inset-0 bg-black/35"></div>

                <motion.div
                    className="relative mx-auto max-w-350 px-4 py-14 text-white md:px-8 md:py-18 flex flex-col gap-6 md:gap-10"
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                >
                    <div className="grid grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat, index) => (
                            <motion.div
                                className="px-4 py-7 first:border-b-2 odd:border-l-0 last:border-t-2 md:first:border-b-0 md:last:border-t-0 md:border-b-0 md:border-l-2 md:odd:border-l-2 border-white/60"
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.08,
                                }}
                            >
                                <p className="text-4xl font-light tracking-tight md:text-6xl">
                                    {stat.value}
                                </p>
                                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 md:text-sm">
                                    {stat.label}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                        {highlights.map((item, index) => (
                            <motion.article
                                className="border border-white/35 bg-black/15 p-5 backdrop-blur-sm"
                                key={item.title}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.35 }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.08,
                                }}
                            >
                                <p className="text-accent text-lg font-bold tracking-[0.2em] uppercase max-w-xl">
                                    {String(index + 1).padStart(2, "0")}
                                </p>
                                <h3 className="mt-2 text-xl normal-case tracking-normal md:text-2xl">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-base">
                                    {item.description}
                                </p>
                            </motion.article>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
