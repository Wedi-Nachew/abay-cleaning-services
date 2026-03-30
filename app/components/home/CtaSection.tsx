"use client";

import { ChevronRight, PhoneCall } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

export function CtaSection() {
    return (
        <section className="mx-auto max-w-350">
            <div className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr]">
                    <motion.div
                        className="relative min-h-80 md:min-h-115"
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.55, ease: "easeOut" }}
                    >
                        <Image
                            alt="Modern commercial office interior"
                            className="object-cover"
                            fill
                            src="/cta.jpg"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent"></div>
                    </motion.div>

                    <motion.div
                        className="bg-accent text-white flex items-center"
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                            duration: 0.55,
                            delay: 0.08,
                            ease: "easeOut",
                        }}
                    >
                        <div className="w-full px-7 py-10 md:px-10 md:py-12 flex flex-col gap-6">
                            <motion.h2
                                className="text-2xl leading-tight md:text-4xl normal-case tracking-normal"
                                initial={{ opacity: 0, x: 28 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.6 }}
                                transition={{
                                    duration: 0.45,
                                    delay: 0.14,
                                    ease: "easeOut",
                                }}
                            >
                                Looking for a commercial cleaning service?
                            </motion.h2>
                            <motion.div
                                className="flex flex-col gap-3"
                                initial={{ opacity: 0, x: 32 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.2,
                                    ease: "easeOut",
                                }}
                            >
                                <motion.a
                                    href="tel:+1-800-123-4567"
                                    className="py-3 px-5 rounded-full shadow-lg backdrop-blur-md inline-flex items-center justify-around text-lg font-medium bg-white text-accent hover:text-white max-w-48 hover:bg-black transition-colors duration-300"
                                    whileHover={{ y: -2, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <PhoneCall className="h-5 w-5 stroke-1" />
                                    (630) 698-5611
                                </motion.a>
                                <motion.div
                                    whileHover={{ y: -2, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Link
                                        className="py-3 px-5 rounded-full shadow-lg inline-flex items-center justify-around  font-medium bg-white text-accent hover:text-white max-w-48 hover:bg-black transition-colors duration-300"
                                        href="#quote-section"
                                    >
                                        Get Started
                                        <ChevronRight className="h-5 w-5 stroke-1.5" />
                                    </Link>
                                </motion.div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
