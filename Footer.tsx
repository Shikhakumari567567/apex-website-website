import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
} from "lucide-react";

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Specialities", href: "/specialities" },
  { name: "Our Doctors", href: "/doctors" },
  { name: "Book Appointment", href: "/appointment" },
  { name: "Health Packages", href: "/facilities" },
];

const departments = [
  "Pediatrics",
  "Cardiology",
  "Orthopedics",
  "Neurology",
  "General Medicine",
];

export default function Footer() {
  return (
    <footer className="bg-[#0D2032] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

        {/* Hospital Information */}
        <div>
          <h2 className="text-lg font-bold uppercase tracking-wide">
            Apex Hospital Multispeciality & Child Care
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            Apex Hospital Multispeciality & Child Care — providing
            quality healthcare with a compassionate touch,
            right in the heart of Delhi.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wide">
            Quick Links
          </h3>

          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-[#20A464]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Departments */}
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wide">
            Departments
          </h3>

          <ul className="space-y-3">
            {departments.map((department) => (
              <li
                key={department}
                className="text-sm text-slate-400"
              >
                {department}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wide">
            Contact Us
          </h3>

          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <MapPin size={17} className="mt-1 shrink-0 text-[#20A464]" />
              <span>
                G87Q+Q75, Shamsul Rd, Khadda Colony,
                Jaitpur, New Delhi, Delhi 110044
              </span>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-[#20A464]" />
              <a href="tel:+918447772830" className="hover:text-white">
                +91 84477 72830
              </a>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-[#20A464]" />
              <span>Emergency: +91 84477 72830</span>
            </li>

            <li className="flex items-center gap-3">
              <Mail size={16} className="shrink-0 text-[#20A464]" />
              <a
                href="mailto:apex2025hospital@gmail.com"
                className="break-all hover:text-white"
              >
                apex2025hospital@gmail.com
              </a>
            </li>

            <li className="flex items-center gap-3">
              <Clock3 size={16} className="shrink-0 text-[#20A464]" />
              <span>Open 24 Hours, 7 Days a Week</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-700/70">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © 2026 Apex Hospital Multispeciality & Child Care.
            All rights reserved.
          </p>

          <p>Designed with care for better healthcare.</p>
        </div>
      </div>
    </footer>
  );
}
