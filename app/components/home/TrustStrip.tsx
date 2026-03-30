"use client";

import { motion } from "motion/react";
import {
    MdVerified,
    MdFamilyRestroom,
    MdHistory,
    MdLocationOn,
} from "react-icons/md";

const trustItems = [
    {
        icon: MdFamilyRestroom,
        title: "Family Owned",
        body: "Real people. Real accountability.",
    },
    {
        icon: MdVerified,
        title: "Fully Bonded",
        body: "Insured. Protected. Trusted.",
    },
    {
        icon: MdHistory,
        title: "30+ Years",
        body: "Expertise built over decades.",
    },
    {
        icon: MdLocationOn,
        title: "Wheaton Local",
        body: "Serving our neighbors since day one.",
    },
];

export function TrustStrip() {
    return (
        <section className="bg-accent py-20">
            <div className="mx-auto max-w-350 px-4 md:px-8">
                <motion.div
                    className="grid grid-cols-1 gap-8 md:grid-cols-4"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.35 }}
                    variants={{
                        hidden: {},
                        show: {
                            transition: {
                                staggerChildren: 0.12,
                            },
                        },
                    }}
                >
                    {trustItems.map((item) => (
                        <motion.div
                            className="brutalist-shadow bg-white p-8 transition-all hover:translate-y-1 hover:shadow-background-accent"
                            key={item.title}
                            variants={{
                                hidden: { opacity: 0, y: 26 },
                                show: {
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        duration: 0.5,
                                        ease: "easeOut",
                                    },
                                },
                            }}
                            whileHover={{ y: 4 }}
                        >
                            <item.icon className="mb-4 text-3xl text-accent" />
                            <h4 className="mb-2 text-2xl font-black">
                                {item.title}
                            </h4>
                            <p className="">{item.body}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
