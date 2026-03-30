"use client";

import { motion } from "motion/react";
import Image from "next/image";

const footerServices = ["OFFICE", "FINANCIAL", "RELIGIOUS", "PROPERTY"];
const quickLinks = [
    { href: "#home", label: "HOME" },
    { href: "#about", label: "ABOUT" },
    { href: "#services", label: "SERVICES" },
    { href: "#quote", label: "CONTACT" },
];
const serviceAreas = [
    "WHEATON",
    "CAROL STREAM",
    "GLEN ELLYN",
    "NAPERVILLE",
    "LISLE",
];

export function SiteFooter() {
    return (
        <motion.footer
            className="bg-black pb-4 pt-16 text-white"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
        >
            <div className="mx-auto max-w-350 px-4 md:px-8">
                <div className="mb-24 flex flex-col justify-between gap-16 md:flex-row">
                    <motion.div
                        className="md:w-1/3 flex flex-col gap-4"
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="flex items-center gap-2">
                            <Image
                                src="/company_logo.png"
                                alt="Abay Cleaning"
                                width={50}
                                height={50}
                            />
                            <p className="font-bold text-white text-2xl">
                                ABAY CLEANING SERVICES
                            </p>
                        </div>
                        <p className="text-lg font-semibold leading-tight uppercase italic">
                            TWENTY YEARS OF PURITY. SPOTLESS JANITORIAL SERVICES
                            FOR THE CHICAGO WEST SUBURBS.
                        </p>
                        <div className="mt-12 flex flex-col items-start gap-4">
                            <a
                                href="tel:+16305550123"
                                className="text-2xl transition-color duration-500 hover:text-accent hover:underline"
                            >
                                (630) 555-0123
                            </a>
                            <a
                                href="mailto:hello@abaycleaning.com"
                                className="text-xl transition-colors duration-500 hover:text-accent underline"
                            >
                                HELLO@ABAYCLEANING.COM
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="flex-1 grid-cols-2 gap-12 md:grid md:grid-cols-3"
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={{
                            hidden: {},
                            show: { transition: { staggerChildren: 0.1 } },
                        }}
                    >
                        <motion.div
                            variants={{
                                hidden: { opacity: 0, y: 14 },
                                show: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { duration: 0.35 },
                                },
                            }}
                        >
                            <h4 className="decoration-accent mb-8 text-xl font-black underline decoration-4 underline-offset-8">
                                SERVICES
                            </h4>
                            <ul className="space-y-4 text-lg font-medium uppercase">
                                {footerServices.map((item) => (
                                    <li key={item}>
                                        <a
                                            className="hover:line-through"
                                            href="#services"
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            className="mt-12 md:mt-0"
                            variants={{
                                hidden: { opacity: 0, y: 14 },
                                show: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { duration: 0.35 },
                                },
                            }}
                        >
                            <h4 className="decoration-accent mb-8 text-xl font-black underline decoration-4 underline-offset-8">
                                QUICK LINKS
                            </h4>
                            <ul className="space-y-4 text-lg font-medium uppercase">
                                {quickLinks.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            className="hover:line-through"
                                            href={item.href}
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            className="mt-12 md:mt-0"
                            variants={{
                                hidden: { opacity: 0, y: 14 },
                                show: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { duration: 0.35 },
                                },
                            }}
                        >
                            <h4 className="decoration-accent mb-8 text-xl font-black underline decoration-4 underline-offset-8">
                                Service Areas
                            </h4>
                            <ul className="space-y-3 text-lg font-medium uppercase">
                                {serviceAreas.map((item) => (
                                    <li key={item}>
                                        <a
                                            className="hover:line-through"
                                            href="#quote"
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 border-t-2 border-white/20 pt-8 text-sm font-bold uppercase opacity-50 md:flex-row">
                    <p>
                        © {new Date().getFullYear()} ABAY CLEANING SERVICES. ALL
                        RIGHTS RESERVED.
                    </p>
                    <p>LOCALLY OPERATED IN WHEATON, ILLINOIS.</p>
                </div>
            </div>
        </motion.footer>
    );
}
