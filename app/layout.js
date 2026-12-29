import { display, sans, serif, brand } from "@/lib/fonts";
import "./globals.css";

export const metadata = { title: "Dhimahi | Real Estate", description: "Considered spaces by Dhimahi." };

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${serif.variable} ${sans.variable} ${display.variable} ${brand.variable}`} suppressHydrationWarning>
            <body className="bg-paper font-sans text-[1.05rem]/[1.65] text-green">{children}</body>
        </html>
    );
}
