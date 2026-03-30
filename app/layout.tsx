import type { Metadata } from "next";
import { Lato, Montserrat, Raleway } from "next/font/google";
import "./globals.css";

const headingFont = Lato({
    variable: "--font-heading",
    weight: ["300", "400", "700"],
    subsets: ["latin"],
});

const bodyFont = Raleway({
    variable: "--font-body",
    weight: ["200", "300", "400", "500", "700"],
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Abay Cleaning | Best Commercial Cleaning in Wheaton, IL",
    description:
        "Commercial cleaning in Wheaton and the west suburbs with a bold, modern approach.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
        >
            <body className="min-h-full overflow-x-hidden">{children}</body>
        </html>
    );
}
