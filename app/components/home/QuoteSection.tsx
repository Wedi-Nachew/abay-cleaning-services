"use client";

import { motion } from "motion/react";

const locations = [
    "WHEATON",
    "NAPERVILLE",
    "GLEN ELLYN",
    "LISLE",
    "CAROL STREAM",
    "WEST CHICAGO",
];

const services = [
    "OFFICE CLEANING",
    "FINANCIAL BRANCH",
    "RELIGIOUS FACILITY",
    "PROPERTY MGMT",
];

const cityOptions = [
    "WHEATON",
    "CAROL STREAM",
    "GLEN ELLYN",
    "NAPERVILLE",
    "LISLE",
];

export function QuoteSection() {
    const fieldClasses =
        "w-full border-2 border-black/80 p-2 text-base focus-visible:border-accent focus-visible:outline-none";

    return (
        <section
            id="quote-section"
            className="border-b-4 border-black py-12 md:py-18"
        >
            <div className="mx-auto max-w-350 px-4 md:px-8">
                <div className="grid grid-cols-1 gap-20 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -22 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.h2
                            className="mb-6 text-3xl md:text-5xl leading-none"
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.6 }}
                            transition={{ duration: 0.35 }}
                        >
                            GET
                            <span className="accent-text italic"> STARTED</span>
                        </motion.h2>
                        <motion.form
                            className="flex flex-col gap-4 md:gap-8"
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={{
                                hidden: {},
                                show: { transition: { staggerChildren: 0.07 } },
                            }}
                        >
                            <motion.div
                                className="grid grid-cols-1 gap-8 md:grid-cols-2"
                                variants={{
                                    hidden: { opacity: 0, y: 12 },
                                    show: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.35 },
                                    },
                                }}
                            >
                                <div>
                                    <label
                                        htmlFor="full-name"
                                        className="mb-2 block text-base font-semibold  uppercase"
                                    >
                                        Your Name
                                    </label>
                                    <input
                                        className={fieldClasses}
                                        placeholder="FULL NAME"
                                        type="text"
                                        id="full-name"
                                        name="full-name"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-base font-semibold uppercase"
                                    >
                                        Your Email
                                    </label>
                                    <input
                                        className={fieldClasses}
                                        placeholder="Your Email"
                                        type="email"
                                        id="email"
                                        name="email"
                                    />
                                </div>
                            </motion.div>

                            <motion.div
                                className="grid grid-cols-1 gap-8 md:grid-cols-2"
                                variants={{
                                    hidden: { opacity: 0, y: 12 },
                                    show: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.35 },
                                    },
                                }}
                            >
                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="mb-2 block text-base font-semibold  uppercase"
                                    >
                                        Your Phone
                                    </label>
                                    <input
                                        className={fieldClasses}
                                        placeholder="(608) 555-1234"
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="service"
                                        className="mb-2 block text-base font-semibold uppercase"
                                    >
                                        Service
                                    </label>
                                    <select
                                        title="service"
                                        className={fieldClasses}
                                        id="service"
                                        name="service"
                                    >
                                        {services.map((service) => (
                                            <option key={service}>
                                                {service}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </motion.div>

                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 12 },
                                    show: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.35 },
                                    },
                                }}
                            >
                                <label className="mb-2 block text-base font-semibold uppercase">
                                    Location
                                </label>
                                <select
                                    title="service areas"
                                    className={fieldClasses}
                                >
                                    {cityOptions.map((city) => (
                                        <option key={city}>{city}</option>
                                    ))}
                                </select>
                            </motion.div>

                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 12 },
                                    show: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.35 },
                                    },
                                }}
                            >
                                <label className="mb-2 block text-base font-semibold uppercase">
                                    Brief Details
                                </label>
                                <textarea
                                    className={fieldClasses}
                                    placeholder="WHAT DO YOU NEED CLEANED?"
                                    rows={4}
                                />
                            </motion.div>

                            <motion.button
                                className="bg-accent rounded-full w-full py-2 text-lg font-medium  text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                type="button"
                                variants={{
                                    hidden: { opacity: 0, y: 12 },
                                    show: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.35 },
                                    },
                                }}
                                whileHover={{ scale: 1.01, y: -1 }}
                                whileTap={{ scale: 0.99 }}
                            >
                                Send Request Now
                            </motion.button>
                        </motion.form>
                    </motion.div>

                    <motion.div
                        className="flex flex-col"
                        initial={{ opacity: 0, x: 22 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: 0.5, delay: 0.06 }}
                    >
                        <motion.h2
                            className="mb-3 text-xl md:text-3xl leading-none"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.6 }}
                            transition={{ duration: 0.35, delay: 0.08 }}
                        >
                            We Serve The West Suburbs
                        </motion.h2>
                        <motion.div
                            className="mb-5 grid grid-cols-2 gap-4 md:grid-cols-3"
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={{
                                hidden: {},
                                show: { transition: { staggerChildren: 0.05 } },
                            }}
                        >
                            {locations.map((location) => (
                                <motion.span
                                    className="border-2 border-accent p-2 text-center font-semibold"
                                    key={location}
                                    variants={{
                                        hidden: { opacity: 0, y: 10 },
                                        show: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.3 },
                                        },
                                    }}
                                >
                                    {location}
                                </motion.span>
                            ))}
                        </motion.div>
                        <motion.div
                            className="relative flex-1 overflow-hidden bg-transparent"
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.4, delay: 0.12 }}
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2573.0416060134066!2d-88.11512562461495!3d41.8590197666096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e5460374b42d5%3A0xb03ae3f6fdb9eee1!2sAbay%20Cleaning%20Service!5e1!3m2!1sen!2set!4v1774642182615!5m2!1sen!2set"
                                allowFullScreen={true}
                                title="Abay Cleaning Service location map"
                                className="h-116 w-full object-cover"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
