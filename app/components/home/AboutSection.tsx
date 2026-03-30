"use client";

import { motion } from "motion/react";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            when: "beforeChildren",
            staggerChildren: 0.1,
            delayChildren: 0.08,
        },
    },
};

const mediaVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.985 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.7, ease: smoothEase },
    },
};

const textBlockVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.62, ease: smoothEase },
    },
};

const textLineVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.52, ease: smoothEase },
    },
};

export function AboutSection() {
    return (
        <motion.section
            className="py-24"
            id="about"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2, margin: "0px 0px -12% 0px" }}
            variants={sectionVariants}
        >
            <div className="mx-auto flex max-w-350 flex-col items-center gap-20 px-4 md:px-8 lg:flex-row">
                <div className="relative lg:w-1/2">
                    <motion.div
                        className="brutalist-border brutalist-shadow bg-black"
                        variants={mediaVariants}
                    >
                        <img
                            alt="Family owned cleaning team"
                            className="block h-auto w-full transition-all duration-700 "
                            src="/founder-protrait.jpg"
                        />
                    </motion.div>
                    <motion.div
                        className="accent-bg brutalist-shadow absolute -right-10 -top-10 hidden rotate-3 p-12 text-white md:block"
                        variants={textLineVariants}
                    >
                        <p className="text-7xl font-black leading-none">30+</p>
                        <p className="text-xl font-bold tracking-widest italic">
                            YEARS TRUST
                        </p>
                    </motion.div>
                </div>

                <motion.div className="lg:w-1/2" variants={textBlockVariants}>
                    <motion.h2
                        className="mb-4 text-3xl md:text-5xl leading-[0.9]"
                        variants={textLineVariants}
                    >
                        BEYOND THE
                        <span className="text-accent italic"> SURFACE</span>
                    </motion.h2>
                    <motion.p
                        className="mb-8 text-xl font-semibold leading-tight"
                        variants={textLineVariants}
                    >
                        QUALITY COMMERCIAL CLEANING SINCE 1995.
                    </motion.p>
                    <motion.div
                        className="flex flex-col text-black/75 gap-4 text-lg font-medium"
                        variants={sectionVariants}
                    >
                        <motion.p variants={textLineVariants}>
                            Abay Cleaning Service has been providing quality
                            commercial cleaning and janitorial services since
                            1995. As a family-owned company, we maintain high
                            cleaning standards and a unique level of
                            professionalism. A positive attitude and a strong
                            interest in our clients&#39; satisfaction have
                            allowed us to remain successful over the years, and
                            we take pride in continuing to offer that service
                            today.
                        </motion.p>
                        <motion.p variants={textLineVariants}>
                            We specialize in janitorial services, window
                            cleaning, and floor care, delivered at an extremely
                            competitive price for businesses, offices, and
                            churches.
                        </motion.p>
                        <motion.p variants={textLineVariants}>
                            Our crews work at night after most employees have
                            left, so your daily business operations are never
                            interrupted. We clean thoroughly and leave your
                            facility sanitized and shining for the next business
                            day.
                        </motion.p>
                    </motion.div>
                    <motion.div
                        className="mt-6 flex flex-wrap gap-3"
                        variants={sectionVariants}
                    >
                        <motion.span
                            className="brutalist-border px-3 py-2 font-semibold"
                            variants={textLineVariants}
                        >
                            #SINCE1995
                        </motion.span>
                        <motion.span
                            className="brutalist-border px-3 py-2 font-semibold"
                            variants={textLineVariants}
                        >
                            #FAMILYOWNED
                        </motion.span>
                        <motion.span
                            className="brutalist-border px-3 py-2 font-semibold"
                            variants={textLineVariants}
                        >
                            #SATISFACTIONGUARANTEED
                        </motion.span>
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    );
}
