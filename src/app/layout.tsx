import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apex Hospital | Quality Healthcare",
  description:
    "Apex Hospital provides quality healthcare, experienced doctors and modern medical facilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Emergency Contact Bar */}
        <section className="w-full text-center">
          <a
            href="tel:+918447772830"
            className="block bg-[#C62828] px-4 py-3 text-sm font-bold text-white md:text-base"
          >
            24×7 Emergency Services — Call Now: +91 84477 72830
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 bg-[#124B7A] px-4 py-3 text-xs text-white md:text-sm">
            <a
              href="https://www.google.com/maps/place/APEX+HOSPITAL+MULTISPECIALITY+%26+CHILD+CARE./@28.5143987,77.3382454,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              G87Q+Q75, Shamsul Rd, Khadda Colony, Jaitpur, New Delhi, Delhi 110044
            </a>
            <span className="hidden sm:inline">|</span>
            <span>Open 24 Hours</span>
            <span className="hidden sm:inline">|</span>
            <a
              href="mailto:apex2025hospital@gmail.com"
              className="hover:underline"
            >
              apex2025hospital@gmail.com
            </a>
          </div>
        </section>

        <Header />
        <main>{children}</main>
        <Footer />

        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/918447772830?text=Hello%20APEX%20HOSPITAL!%20I%20need%20help%20regarding%20my%20health."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Apex Hospital on WhatsApp"
          title="Chat on WhatsApp"
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#20A464] text-white shadow-lg transition hover:scale-110 hover:bg-[#188653]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="29"
            height="29"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
