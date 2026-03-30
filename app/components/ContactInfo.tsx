"use client";

import { Clock, Mail, Map, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

const ContactInfo = () => {
    return (
        <motion.section
            className="py-9 bg-mist-900 text-white flex flex-col md:flex-row justify-around gap-8 px-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            variants={{
                hidden: {},
                show: {
                    transition: {
                        staggerChildren: 0.1,
                    },
                },
            }}
        >
            <motion.div
                className="flex items-center gap-4"
                variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
            >
                <Phone className="text-accent h-9 w-9 stroke-[0.9]" />
                <div>
                    <h3 className="font-lighter text-white/80">Call Us</h3>
                    <a
                        href="tel:(630)698-5611"
                        className="text-lg text-white font-medium hover:underline"
                    >
                        (630) 698-5611
                    </a>
                </div>
            </motion.div>

            <motion.div
                className="flex items-center gap-4"
                variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
            >
                <Mail className="text-accent h-9 w-9 stroke-[0.9]" />
                <div>
                    <h3 className="font-lighter text-white/80">Email Us</h3>
                    <a
                        href="mailto:info@cleaningcompany.com"
                        className="text-lg text-white font-medium hover:underline"
                    >
                        info@abaycleaningservice.com
                    </a>
                </div>
            </motion.div>

            <motion.div
                className="flex items-center gap-4"
                variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
            >
                <MapPin className="text-accent h-9 w-9 stroke-[0.9]" />
                <div>
                    <h3 className="font-lighter text-white/80">
                        Wheaton, IL 60187
                    </h3>
                    <p className="text-lg text-white font-medium">
                        417 W Roosevelt Rd
                    </p>
                </div>
            </motion.div>

            <motion.div
                className="flex items-center gap-4"
                variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
            >
                <Clock className="text-accent h-9 w-9 stroke-[0.9]" />
                <div>
                    <p className="text-lg text-white">Mon-Fri: 8am - 6pm</p>
                    <p className="text-lg text-white ">Sat: 9am - 4pm</p>
                </div>
            </motion.div>
        </motion.section>
    );
};

export default ContactInfo;
