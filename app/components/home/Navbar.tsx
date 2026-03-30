"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { Menu, X } from "lucide-react";

export function Navbar({ showStickyHeader }: { showStickyHeader: boolean }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: "#home", label: "HOME" },
        { href: "#services", label: "SERVICES" },
        { href: "#about", label: "ABOUT" },
        { href: "#gallery", label: "WORK" },
        { href: "#quote", label: "CONTACT" },
    ];

    return (
        <>
            <motion.header
                className={`absolute top-0 left-0 right-0 z-50 hidden w-full md:block ${
                    showStickyHeader
                        ? "pointer-events-none"
                        : "pointer-events-auto"
                }`}
                initial={{ opacity: 1, y: 0 }}
                animate={{
                    opacity: showStickyHeader ? 0 : 1,
                    y: showStickyHeader ? -4 : 0,
                }}
                viewport={{ once: true }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                style={{ willChange: "transform, opacity" }}
            >
                <div className="mx-auto max-w-350 px-4 pt-3 md:px-8 text-white">
                    <motion.div
                        className="mb-3 flex items-center justify-between border-b border-white/20 pb-2 text-xs font-medium"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            delay: 0.6,
                            ease: "easeOut",
                        }}
                    >
                        <div className="flex items-center gap-5 text-sm">
                            <a
                                href="https://maps.google.com/?q=Wheaton+IL"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex font-extrabold items-center gap-1.5 text-white/90 transition-colors hover:text-accent hover:underline"
                            >
                                <MapPin size={14} />
                                417 W Roosevelt Rd, Wheaton, IL
                            </a>
                            <a
                                href="mailto:info@abaycleaning.com"
                                className="inline-flex font-extrabold items-center gap-1.5 text-white transition-colors hover:text-accent hover:underline"
                            >
                                <Mail size={14} />
                                info@abaycleaning.com
                            </a>
                            <a
                                href="tel:+16305551234"
                                className="inline-flex font-extrabold items-center gap-1.5 text-white transition-colors hover:text-accent hover:underline"
                            >
                                <Phone size={14} />
                                +1 (630) 555-1234
                            </a>
                        </div>
                        <div className="flex items-center gap-2">
                            <a
                                href="#"
                                aria-label="Facebook"
                                className="inline-flex"
                            >
                                <FaFacebookF className="w-4 h-4 text-white font-extrabold transition-colors duration-300 hover:text-accent" />
                            </a>
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="inline-flex text-white transition-colors  hover:text-white"
                            >
                                <FaInstagram className="w-4 h-4 text-white font-extrabold transition-colors duration-300 hover:text-accent" />
                            </a>
                            <a
                                href="#"
                                aria-label="Twitter"
                                className="inline-flex"
                            >
                                <FaXTwitter className="w-4 h-4 text-white font-extrabold transition-colors duration-300 hover:text-accent" />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="flex items-center justify-between py-2"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            delay: 0.8,
                            ease: "easeOut",
                        }}
                    >
                        <Link
                            href="/"
                            className="brutalist-font flex items-center gap-2 text-xl font-black tracking-tighter uppercase"
                        >
                            <Image
                                src="/company_logo.png"
                                alt="Company Logo"
                                width="48"
                                height="48"
                            />
                            ABAY CLEANING SERVICE
                        </Link>
                        <div className="hidden gap-8 text-sm md:flex lg:text-base">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    className="hover:line-through"
                                    href={link.href}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                        <Link
                            className="bg-accent rounded-full px-6 py-2 font-light text-white shadow-md transition-all"
                            href="#quote"
                        >
                            Get Quote
                        </Link>
                    </motion.div>
                </div>
            </motion.header>

            <motion.header
                className={`fixed top-0 left-0 right-0 z-50 hidden w-full border-b border-black/10 bg-white/95 backdrop-blur-lg shadow-lg md:block ${
                    showStickyHeader
                        ? "pointer-events-auto"
                        : "pointer-events-none"
                }`}
                initial={{ opacity: 0, y: -8 }}
                animate={{
                    opacity: showStickyHeader ? 1 : 0,
                    y: showStickyHeader ? 0 : -8,
                }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                style={{ willChange: "transform, opacity" }}
            >
                <div className="mx-auto flex max-w-350 items-center justify-between px-4 py-4 md:px-8 text-black">
                    <Link
                        href="/"
                        className="brutalist-font flex items-center gap-2 text-xl font-black tracking-tighter uppercase"
                    >
                        <Image
                            src="/company_logo.png"
                            alt="Company Logo"
                            width="48"
                            height="48"
                        />
                        ABAY CLEANING SERVICE
                    </Link>
                    <div className="hidden gap-8 text-sm md:flex lg:text-sm">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                className="hover:line-through"
                                href={link.href}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <Link
                        className="bg-accent rounded-full text-base px-4 py-2 font-light text-white shadow-md transition-all"
                        href="#quote"
                    >
                        GET QUOTE
                    </Link>
                </div>
            </motion.header>

            <motion.header
                className="sticky top-0 z-50 w-full border-b border-black/25 bg-white shadow-lg md:hidden"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
            >
                <div className="mx-auto flex max-w-350 items-center justify-between px-4 py-3">
                    <Link
                        href="/"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="brutalist-font flex items-center gap-2 text-base font-black tracking-tighter uppercase"
                    >
                        <Image
                            src="/company_logo.png"
                            alt="Company Logo"
                            width="36"
                            height="36"
                        />
                        ABAY CLEANING
                    </Link>
                    <button
                        type="button"
                        aria-label={
                            isMobileMenuOpen
                                ? "Close navigation menu"
                                : "Open navigation menu"
                        }
                        aria-controls="mobile-nav-menu"
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 text-black transition-colors hover:bg-black hover:text-white"
                    >
                        {isMobileMenuOpen ? (
                            <X size={18} />
                        ) : (
                            <Menu size={18} />
                        )}
                    </button>
                </div>

                {isMobileMenuOpen && (
                    <nav
                        id="mobile-nav-menu"
                        className="border-t border-black/10 bg-white px-4 pb-4"
                    >
                        <div className="flex flex-col gap-2 pt-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="rounded-lg px-2 py-2 text-sm font-semibold tracking-wide text-black transition-colors hover:bg-black hover:text-white"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </nav>
                )}
            </motion.header>
        </>
    );
}
