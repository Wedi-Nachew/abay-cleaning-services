"use client";

import Marquee from "react-fast-marquee";
import { motion } from "motion/react";

const tickerItems = [
    "Office Cleaning",
    "Financial Institutions",
    "Religious Facilities",
    "Property Management",
    "30+ Years Excellence",
    "Office Cleaning",
    "Financial Institutions",
    "Religious Facilities",
    "Property Management",
];

export function ServiceTicker() {
    return (
        <motion.div
            className="select-none overflow-hidden border-b-4 border-accent bg-accent py-6 text-white"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <Marquee
                speed={120}
                className="flex gap-12 text-3xl uppercase italic overflow-y-hidden"
            >
                {tickerItems.map((item, index) => (
                    <span key={`${item}-${index}`}>
                        {item}
                        {index < tickerItems.length - 1 ? (
                            <span>&nbsp; • &nbsp;</span>
                        ) : (
                            ""
                        )}
                    </span>
                ))}
            </Marquee>
        </motion.div>
    );
}
