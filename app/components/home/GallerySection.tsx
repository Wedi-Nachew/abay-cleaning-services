"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

const galleryItems = [
    {
        label: "NAPERVILLE_HQ",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxJ4FuTucc33F7CvaK0RftVEvGkxYehnfSG8ReJ3x0WsusDxr4o4r8GL9w5U7qgMK8porr5yB0jgX-6iEKu5QcdkgvSv-bavS32FlGZxrGOHNyKpC7-uapxQeNhHFksVEGt0ELj5H8fUkJ4z469f26NX495eXD8mJMX6lkyo37G4J6MHCPLeMlUZnv8UJY1Lt_v2hCxoWD273WgyKONBxgyGSThxxR_4p_cUALKPjQY5EUyuZvVgMJs0EIgerMG9fSxQwGKzMDyWA",
    },
    {
        label: "HARDWOOD_REF_01",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCA5vWB8yxXT3o_vV59MmMjTkVG8Jl6T73X2FRNdoyv1Oiwn5n576YvWULYMnSlUKpBzrwLTXeSm0QJYUjyCkWwYQDv_2v6EPNINxVsktDqBa8fg5vBpnPhD3H0p_SPVhe8nHkY4MSQYQy6nR2KZxotfT4c5O2VgLuRiaa1mnmKeWre1adEjoEzWtIdzyYzfXGShecTeytlFuOT21ElHUlJRiQvGYu71eWOtoX32tgb63DhiPXvLyci3zEFoAZnv2IRnj91LW0M8LI",
    },
    {
        label: "CONF_SUITE_B",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsXSXC_J7cePkvxdM5nRIRLAeaYASAGJjy2rPlGnM6WefS6tZ-LrV47V7neU-ypzp3aoYsgrcqsJZEz-XwQGYzCloDeOQeozRfHVI-VtAre7vGoJ1v9OrAA2ebWR6L9YjZoBAIADkusx3-Ubf5ysVnx0RczzNQ3JZFDB6QJR_Jbyk_yLSb9g_A1l0Qov5zkK6mM97WhJ1O2nN4SPkiFxdFoyiorYxqvBqI2IyBX9PdVdzk3JPOiT5FbcNLj0rIDOflDY0U1Cmj_ek",
    },
    {
        label: "LOBBY_POLISH",
        image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=80",
    },
    {
        label: "WINDOW_CARE",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    },
    {
        label: "NIGHT_SHIFT_FINISH",
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    },
];

export function GallerySection() {
    const itemsPerView = 3;
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedImage, setSelectedImage] = useState<{
        label: string;
        image: string;
    } | null>(null);
    const trackRef = useRef<HTMLDivElement | null>(null);

    const maxIndex = Math.max(galleryItems.length - itemsPerView, 0);

    const scrollToIndex = (index: number) => {
        const track = trackRef.current;
        if (!track) {
            return;
        }

        const nextIndex = Math.max(0, Math.min(index, maxIndex));
        const target = track.children[nextIndex] as HTMLElement | undefined;

        if (!target) {
            return;
        }

        track.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
        setActiveIndex(nextIndex);
    };

    const totalPositions = maxIndex + 1;

    const goPrevious = () => {
        const nextIndex = activeIndex === 0 ? maxIndex : activeIndex - 1;
        scrollToIndex(nextIndex);
    };

    const goNext = () => {
        const nextIndex = activeIndex === maxIndex ? 0 : activeIndex + 1;
        scrollToIndex(nextIndex);
    };

    return (
        <section className="bg-white py-24" id="gallery">
            <div className="mx-auto max-w-350 px-4 md:px-8">
                <motion.h2
                    className="mb-12 text-3xl md:text-6xl"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.75 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                >
                    RAW
                    <span className="text-accent"> TRANSFORMATIONS</span>
                </motion.h2>

                {/* <div className="mb-5 flex items-center justify-between text-sm uppercase tracking-wide text-black/70">
                    <span>Showing at least {itemsPerView} photos per view</span>
                    <span>
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(totalPositions).padStart(2, "0")}
                    </span>
                </div> */}

                <div className="relative">
                    <button
                        aria-label="Previous gallery photo"
                        className="absolute -left-4 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black"
                        onClick={goPrevious}
                        type="button"
                    >
                        <ChevronLeft className="h-6 w-6" />
                    </button>

                    <button
                        aria-label="Next gallery photo"
                        className="absolute -right-4 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black"
                        onClick={goNext}
                        type="button"
                    >
                        <ChevronRight className="h-6 w-6" />
                    </button>

                    <div
                        className="flex snap-x snap-mandatory gap-4 overflow-hidden scroll-smooth"
                        ref={trackRef}
                    >
                        {galleryItems.map((item, index) => (
                            <motion.article
                                className="group relative h-56 shrink-0 basis-[calc((100%-2rem)/3)] overflow-hidden text-left md:h-80"
                                key={item.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.05,
                                }}
                                whileHover={{ y: -3 }}
                            >
                                <motion.img
                                    alt={item.label}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src={item.image}
                                    whileHover={{ scale: 1.07 }}
                                    transition={{
                                        duration: 0.4,
                                        ease: "easeOut",
                                    }}
                                />
                                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/35" />
                                <span className="absolute left-3 top-3 border border-white/70 bg-black/45 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    {item.label}
                                </span>
                                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <button
                                        className="inline-flex items-center gap-2 rounded-full border border-white bg-black/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
                                        onClick={() => setSelectedImage(item)}
                                        type="button"
                                    >
                                        <Expand className="h-4 w-4" />
                                        View Larger
                                    </button>
                                </span>
                            </motion.article>
                        ))}
                    </div>
                </div>

                <motion.div
                    className="mt-5 flex items-center justify-center gap-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.35 }}
                >
                    {Array.from({ length: totalPositions }).map((_, index) => (
                        <button
                            aria-label={`Go to gallery position ${index + 1}`}
                            aria-current={
                                activeIndex === index ? "true" : "false"
                            }
                            className={`h-2.5 rounded-full transition-all ${
                                activeIndex === index
                                    ? "w-9 bg-accent"
                                    : "w-2.5 bg-black/35 hover:bg-accent/80"
                            }`}
                            key={`gallery-dot-${index}`}
                            onClick={() => scrollToIndex(index)}
                            type="button"
                        />
                    ))}
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedImage ? (
                    <motion.div
                        aria-modal="true"
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85"
                        role="dialog"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        <button
                            aria-label="Close enlarged gallery image"
                            className="absolute inset-0"
                            onClick={() => setSelectedImage(null)}
                            type="button"
                        />

                        <motion.div
                            className="relative z-10"
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 10 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            <button
                                aria-label="Close enlarged gallery image"
                                className="absolute -right-5 -top-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/70 bg-black/55 text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                onClick={() => setSelectedImage(null)}
                                type="button"
                            >
                                <X className="h-6 w-6" />
                            </button>

                            <img
                                alt={selectedImage.label}
                                className="max-h-screen max-w-screen object-contain"
                                src={selectedImage.image}
                            />
                        </motion.div>
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </section>
    );
}
