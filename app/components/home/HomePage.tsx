"use client";

import React, { useEffect } from "react";
import { motion } from "motion/react";
import { AboutSection } from "./AboutSection";
import { GallerySection } from "./GallerySection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { QuoteSection } from "./QuoteSection";
import { ServicesSection } from "./ServicesSection";
import { ServiceTicker } from "./ServiceTicker";
import { SiteFooter } from "./SiteFooter";
import { TestimonialSection } from "./TestimonialSection";
import { TrustStrip } from "./TrustStrip";
import ContactInfo from "../ContactInfo";
import { CtaSection } from "./CtaSection";
import { CompanyStatsSection } from "./CompanyStatsSection";

export function HomePage() {
    const [showStickyHeader, setShowStickyHeader] = React.useState(false);
    useEffect(() => {
        const handleScroll = () => {
            const heroSection = document.getElementById("hero-section");
            if (!heroSection) {
                setShowStickyHeader(false);
                return;
            }

            const { bottom } = heroSection?.getBoundingClientRect();
            // Hysteresis prevents rapid toggle around the exact hero boundary.
            setShowStickyHeader((prev) => {
                if (prev) {
                    return bottom <= 40;
                }
                return bottom <= -40;
            });
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);
    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
        >
            <Navbar showStickyHeader={showStickyHeader} />
            <HeroSection />
            <ServiceTicker />
            <AboutSection />
            <TrustStrip />
            <ServicesSection />
            <GallerySection />
            <TestimonialSection />
            <CompanyStatsSection />
            <CtaSection />
            <QuoteSection />
            <ContactInfo />
            <SiteFooter />
        </motion.main>
    );
}
