"use client";

import { motion } from "motion/react";

const primaryServices = [
    {
        id: "01",
        title: "CORPORATE OFFICES",
        subtitle: "PRECISION CLEANING FOR THE MODERN WORKFORCE.",
        description:
            "Every corner inspected. Every surface sanitized. We elevate morale through extreme cleanliness.",
        image: "/corporate office.png",
        reverse: false,
        darkPanel: false,
    },
    {
        id: "02",
        title: "BANKS & FINANCIAL INSTITUTIONS",
        subtitle: "SECURITY FIRST. PRISTINE SECOND. ALWAYS BOTH.",
        description:
            "High-stakes environments demand high-standard protocols. Vetted teams for elite financial branches.",
        image: "/financial institution.jpg",
        reverse: true,
        darkPanel: true,
    },
];

const secondaryServices = [
    {
        id: "03",
        title: "Churches & Synagogues",
        description:
            "RELIGIOUS FACILITIES HANDLED WITH UTMOST RESPECT AND THOROUGHNESS.",
        image: "/church.jpg",
        isAccent: false,
    },
    {
        id: "04",
        title: "PROPERTY MANAGEMENT",
        description:
            "THE JANITORIAL PARTNER THAT NEVER MISSES A BEAT. SCALABLE AND RELIABLE.",
        image: "/property management.jpg",
        isAccent: true,
    },
];

const tertiaryServices = [
    {
        id: "05",
        title: "EDUCATIONAL FACILITIES",
        description:
            "SAFE AND GERM-FREE LEARNING ENVIRONMENTS. WE PROTECT THE FUTURE OF THE WEST SUBURBS.",
        image: "/school.jpg",
        icon: "school",
        darkPanel: false,
    },
    {
        id: "06",
        title: "HEALTHCARE FACILITIES",
        description:
            "CLINICAL-GRADE STERILIZATION. COMPLIANCE-DRIVEN PROTOCOLS FOR VITAL CARE SPACES.",
        image: "/hospital.jpg",
        icon: "medical_services",
        darkPanel: true,
    },
];

export function ServicesSection() {
    return (
        <motion.section
            className="overflow-hidden bg-white py-24"
            id="services"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <div className="mx-auto max-w-350 px-4 md:px-8">
                <motion.h2
                    className="mb-12 text-6xl leading-none"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.4 }}
                >
                    OUR
                    <span className="accent-text">&nbsp; DOMAIN</span>
                </motion.h2>

                <div className="flex flex-col border-black">
                    {primaryServices.map((service, index) => (
                        <motion.div
                            className={`flex flex-col  ${
                                service.reverse
                                    ? "md:flex-row-reverse"
                                    : "md:flex-row"
                            }`}
                            key={service.id}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.22 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                        >
                            <div
                                className={`group relative h-120 overflow-hidden md:w-3/5 md:border-b-0 `}
                            >
                                <img
                                    alt={service.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src={service.image}
                                />
                                <div className="absolute inset-0 bg-black/10 transition-all duration-500 group-hover:bg-transparent"></div>
                                <div
                                    className={`absolute bottom-0 left-0 w-full bg-linear-to-t from-black/80 to-transparent p-8 ${
                                        service.reverse
                                            ? "text-right"
                                            : "text-left"
                                    }`}
                                >
                                    <h3 className="mb-4 text-3xl text-white md:text-5xl">
                                        {service.title}
                                    </h3>
                                    <p
                                        className={`text-lg italic text-white ${
                                            service.reverse
                                                ? "ml-auto max-w-md"
                                                : "max-w-md"
                                        }`}
                                    >
                                        {service.subtitle}
                                    </p>
                                </div>
                            </div>

                            <div
                                className={`flex flex-col justify-center p-12 md:w-2/5 ${
                                    service.darkPanel
                                        ? "bg-accent text-white"
                                        : "bg-white text-black"
                                }`}
                            >
                                <span
                                    className={`${service.darkPanel ? "text-white" : "text-accent"} mb-8 text-6xl font-black `}
                                >
                                    {service.id}
                                </span>
                                <p className="text-2xl  leading-tight uppercase">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}

                    <div className="flex flex-col md:flex-row">
                        {secondaryServices.map((service, index) => (
                            <motion.div
                                className={`p-12 ${
                                    service.isAccent
                                        ? "accent-bg text-white"
                                        : "bg-white"
                                } ${index === 0 ? "md:w-1/2" : "md:w-1/2"}`}
                                key={service.id}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.08,
                                }}
                            >
                                <span
                                    className={`mb-8 block text-6xl font-black ${
                                        service.isAccent
                                            ? "text-white"
                                            : "text-accent"
                                    }`}
                                >
                                    {service.id}
                                </span>
                                <h3 className="mb-6 text-4xl">
                                    {service.title}
                                </h3>
                                <p className="mb-8 text-lg uppercase">
                                    {service.description}
                                </p>
                                <div
                                    className={`h-68 overflow-hidden  ${service.isAccent ? "border-4 border-white" : ""}`}
                                >
                                    <motion.img
                                        alt={service.title}
                                        className="h-full w-full object-cover transition-tranform duration-500 hover:scale-110"
                                        src={service.image}
                                        whileHover={{ scale: 1.06 }}
                                        transition={{
                                            duration: 0.35,
                                            ease: "easeOut",
                                        }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex flex-col  md:flex-row">
                        {tertiaryServices.map((service, index) => (
                            <motion.div
                                className={`p-12 ${
                                    service.darkPanel
                                        ? "bg-white text-black"
                                        : "bg-accent text-white"
                                } ${index === 0 ? "md:w-1/2" : "md:w-1/2"}`}
                                key={service.id}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.08,
                                }}
                            >
                                <span
                                    className={`mb-8 flex items-center gap-4 text-6xl font-black ${service.darkPanel ? "text-accent" : "text-white"}`}
                                >
                                    {service.id}
                                    {/* <span className="material-symbols-outlined text-5xl">
                                        {service.icon}
                                    </span> */}
                                </span>
                                <h3 className="mb-6 text-3xl">
                                    {service.title}
                                </h3>
                                <p className="mb-8 text-lg uppercase">
                                    {service.description}
                                </p>
                                <div
                                    className={`h-68 overflow-hidden ${!service.darkPanel ? "border-4 border-white" : ""}`}
                                >
                                    <motion.img
                                        alt={service.title}
                                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                        src={service.image}
                                        whileHover={{ scale: 1.06 }}
                                        transition={{
                                            duration: 0.35,
                                            ease: "easeOut",
                                        }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.section>
    );
}
