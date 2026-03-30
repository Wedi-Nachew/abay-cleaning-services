"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export function HeroSection() {
    return (
        <div
            id="hero-section"
            className="relative min-h-screen w-full flex items-center justify-center"
        >
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
            >
                <Image
                    alt="Pristine office environment"
                    className="h-full w-full object-cover"
                    src="/hero-bg.jpg"
                    fill
                />
            </motion.div>
            <div className="absolute inset-0 z-10 bg-black/20"></div>

            <div className="relative z-10 mx-auto w-full max-w-350 px-4 md:px-8 text-white ">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.span
                        className="mb-8 inline-block bg-accent px-4 py-1 text-sm font-bold text-white"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.15 }}
                    >
                        EST. 1995 - WHEATON, IL
                    </motion.span>

                    <motion.h1
                        className="mb-12 text-3xl leading-[0.88] md:text-6xl"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.22 }}
                    >
                        {/* Family Owned. Best Office Cleaning in the West Suburbs. */}
                        Prestine Commercial Cleaning.
                    </motion.h1>

                    <motion.p
                        className="mx-auto max-w-3xl text-xl font-medium leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.32 }}
                    >
                        NO COMPROMISE COMMERCIAL CLEANING. FAMILY OWNED. 30
                        YEARS OF UNSTOPPABLE EXCELLENCE IN THE WEST SUBURBS.
                    </motion.p>
                    <motion.div
                        className="mt-6 flex justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.42 }}
                    >
                        <Link
                            href=""
                            className="inline-block bg-accent py-3 px-8 text font-medium text-white rounded-full transition-colors duration-500 hover:bg-transparent border-2 border-accent hover:border-white"
                        >
                            Get Quote
                        </Link>
                        <a
                            href="tel:+1234567890"
                            className="ml-4 inline-block bg-transparent py-3 px-8 text font-medium text-accent rounded-full transition-colors duration-500 hover:bg-accent border-2 border-accent hover:text-white"
                        >
                            Call Us
                        </a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
