"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  HeartPulse,
  Baby,
  Bone,
  Brain,
  Eye,
  Stethoscope,
  Microscope,
  Activity,
  ArrowRight,
  Ambulance,
  Pill,
  Hospital,
  ShieldCheck,
  Clock,
  UserRound,
  MessageCircle,
  X,
} from "lucide-react";

const specialities = [
  { title: "Pediatrics", desc: "Specialized healthcare for children.", icon: Baby },
  { title: "Cardiology", desc: "Heart health and cardiac care.", icon: HeartPulse },
  { title: "Orthopedics", desc: "Bone, joint and mobility care.", icon: Bone },
  { title: "Neurology", desc: "Brain and nervous system care.", icon: Brain },
  { title: "General Medicine", desc: "Complete medical consultations.", icon: Stethoscope },
  { title: "Ophthalmology", desc: "Comprehensive eye care.", icon: Eye },
  { title: "Dentistry", desc: "Dental health and treatments.", icon: Activity },
  { title: "Pathology & Lab", desc: "Diagnostic and laboratory services.", icon: Microscope },
];


const doctors = [
  { name: "Dr. Shahbar Saifi", specialty: "Pediatrics & Neonatology", qualification: "MBBS, DCH • Fellowship in Neonatology" },
  { name: "Dr. Imrana Akhtar", specialty: "Obstetrics & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Sakil Ahmed", specialty: "General Physician", qualification: "MBBS, FFM, FDM" },
  { name: "Dr. Nabab Khan", specialty: "Senior RMO", qualification: "BAMS" },
  { name: "Dr. Rashmi", specialty: "Obstetrics & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Iram Habeeb", specialty: "Obstetrics & Gynecology / Senior RMO", qualification: "BUMS, MD (OBS & Gynae)" },
  { name: "Dr. Viqar", specialty: "General & Laparoscopic Surgery", qualification: "MBBS, MS" },
  { name: "Dr. Iqra Saifi", specialty: "Obstetrics & Gynecology / RMO", qualification: "BUMS" },
  { name: "Dr. Asma Baseer", specialty: "Obstetrics & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Reetu", specialty: "Obstetrics & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Danish Hussain", specialty: "Urology & Surgery", qualification: "MBBS, MS" },
  { name: "Dr. Istikhar Ahmed", specialty: "Gastroenterology", qualification: "MBBS, MS" },
  { name: "Dr. Zameer", specialty: "Anesthesia & Critical Care", qualification: "MBBS, MD" },
  { name: "Dr. Nadeem", specialty: "Orthopedic Surgery", qualification: "MBBS, MS" },
  { name: "Dr. Sameena Asfaq", specialty: "Cardiology", qualification: "MBBS, MD" },
  { name: "Dr. Nida", specialty: "Obstetrics & Gynecology", qualification: "MBBS, MS (OBS & Gynecology)" },
  { name: "Dr. Abdul Qadir", specialty: "Ophthalmology", qualification: "MBBS, DOMS" },
  { name: "Dr. Naeem Ahmad Siddiqui", specialty: "ENT", qualification: "MBBS, DNB" },
];

export default function Home() {
  const [isDoctorsModalOpen, setIsDoctorsModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  return (
    <>

      {/* Hero Section */}
      <section className="bg-[#F7FAFC] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[#20A464]">
            Trusted Healthcare in Delhi
          </p>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-[#124B7A] sm:text-5xl md:text-6xl">
            Your Health,
            <span className="block text-[#20A464]">
              Our Priority
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
            APEX HOSPITAL MULTISPECIALITY & CHILD CARE delivers
            world-class multispeciality care with compassion,
            advanced technology, and 24×7 availability.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/appointment"
              className="rounded-lg bg-[#20A464] px-7 py-4 font-semibold text-white transition hover:bg-[#188653]">
              Book Appointment
            </Link>

            <a href="https://wa.me/918447772830?text=Hello%20APEX%20HOSPITAL!%20I%20need%20help%20regarding%20my%20health."
              target="_blank" rel="noopener noreferrer"
              className="rounded-lg border-2 border-[#20A464] px-7 py-4 font-semibold text-[#124B7A] transition hover:bg-[#EAF7F0]">
              WhatsApp Us
            </a>

            <Link href="/specialities"
              className="rounded-lg border-2 border-[#124B7A] px-7 py-4 font-semibold text-[#124B7A] transition hover:bg-[#124B7A] hover:text-white">
              Explore Services
            </Link>

            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="rounded-lg border-2 border-[#124B7A] px-7 py-4 font-semibold text-[#124B7A] transition hover:bg-[#124B7A] hover:text-white">
              Our Location
            </button>
          </div>
        </div>
      </section>

      {isLocationModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-6"
          onClick={() => setIsLocationModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-modal-title"
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#20A464]">
                  Visit Us
                </p>
                <h2 id="location-modal-title" className="mt-1 text-xl font-bold text-[#124B7A]">
                  Apex Hospital Location
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(false)}
                aria-label="Close location"
                className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
              >
                <X size={22} />
              </button>
            </div>

            <div className="grid gap-5 p-5 sm:p-7 md:grid-cols-2">
              <Image
                src="/images/apex-hospital-location.webp"
                alt="Exterior of Apex Hospital with pharmacy and emergency entrance"
                width={684}
                height={315}
                className="h-64 w-full rounded-xl object-cover md:h-full md:min-h-72"
              />
              <iframe
                title="Apex Hospital location on Google Maps"
                src="https://maps.google.com/maps?q=28.5143987%2C77.3382454&z=17&output=embed"
                loading="lazy"
                className="h-64 w-full rounded-xl border-0 md:h-full md:min-h-72"
              />
              <div className="md:col-span-2">
                <p className="font-semibold text-[#124B7A]">
                  APEX HOSPITAL MULTISPECIALITY &amp; CHILD CARE
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  28.5143987, 77.3382454
                </p>
                <a
                  href="https://www.google.com/maps/place/APEX+HOSPITAL+MULTISPECIALITY+%26+CHILD+CARE./@28.5143987,77.3382454,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex rounded-lg bg-[#20A464] px-5 py-3 font-semibold text-white transition hover:bg-[#188653]"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistics section */}
      <section className="bg-[#2165A3] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 sm:grid-cols-5">
          {[
            ["15+", "Years of Excellence"],
            ["50+", "Specialist Doctors"],
            ["20K+", "Happy Patients"],
            ["24×7", "Emergency Care"],
            ["100%", "Dedicated to You"],
          ].map(([number, label]) => (
            <div
              key={label}
              className="flex min-h-28 flex-col items-center justify-center border-white/15 px-3 py-6 text-center sm:border-r last:border-r-0"
            >
              <h2 className="text-3xl font-bold md:text-4xl">{number}</h2>
              <p className="mt-1 text-xs text-white/85 md:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hospital facilities strip */}
      <section className="bg-[#C62828] py-5 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-5 px-5">
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Pill size={21} />
            Pharmacy On-Site
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Ambulance size={22} />
            Emergency 24×7
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Baby size={21} />
            Child Care Unit
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Microscope size={21} />
            Advanced Diagnostics
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Hospital size={21} />
            ICU & Rooms
          </div>
        </div>
      </section>

      {/* Specialities */}
      <section id="specialities" className="bg-[#F7FAFC] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#20A464]">
              What We Treat
            </p>
            <h1 className="text-3xl font-bold text-[#124B7A] md:text-4xl">
              Comprehensive Multispeciality Care
            </h1>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Quality healthcare services across multiple specialities,
              focused on patient comfort and well-being.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {specialities.map(({ title, desc, icon: Icon }) => (
              <div
                key={title}
                className="group rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF3FA] text-[#2165A3] transition group-hover:bg-[#124B7A] group-hover:text-white">
                  <Icon size={30} />
                </div>
                <h2 className="text-lg font-bold text-[#124B7A]">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>
                <Link
                  href="/specialities"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#20A464]"
                >
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Our Expert Doctors */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#20A464]">
              Our Team
            </p>
            <h2 className="text-3xl font-bold text-[#124B7A] md:text-4xl">
              Meet Our Expert Doctors
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Highly trained and deeply empathetic — our doctors are here
              to guide you through every step of your health journey.
            </p>
          </div>

          <div className="group w-full overflow-hidden">
            <div className="flex w-max animate-doctors-marquee group-hover:[animation-play-state:paused]">
              {/* Original doctors */}
              <div className="flex shrink-0 gap-6 pr-6">
                {doctors.map((doctor) => (
                  <div
                    key={doctor.name}
                    className="w-[260px] shrink-0 rounded-xl border border-slate-200 bg-[#F7FAFC] p-6 text-center shadow-sm transition hover:shadow-lg sm:w-[280px] lg:w-[300px]"
                  >
                    <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF7F0] text-[#20A464]">
                      <UserRound size={38} strokeWidth={1.6} />
                    </div>

                    <h3 className="text-lg font-bold text-[#124B7A]">
                      {doctor.name}
                    </h3>

                    <p className="mt-2 font-semibold text-[#20A464]">
                      {doctor.specialty}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {doctor.qualification}
                    </p>

                    <Link
                      href="/appointment"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#124B7A] hover:text-[#20A464]"
                    >
                      Book Appointment <ArrowRight size={16} />
                    </Link>
                  </div>
                ))}
              </div>

              {/* Duplicate only for seamless animation */}
              <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
                {doctors.map((doctor) => (
                  <div
                    key={`${doctor.name}-copy`}
                    className="w-[260px] shrink-0 rounded-xl border border-slate-200 bg-[#F7FAFC] p-6 text-center shadow-sm sm:w-[280px] lg:w-[300px]"
                  >
                    <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF7F0] text-[#20A464]">
                      <UserRound size={38} strokeWidth={1.6} />
                    </div>

                    <h3 className="text-lg font-bold text-[#124B7A]">
                      {doctor.name}
                    </h3>

                    <p className="mt-2 font-semibold text-[#20A464]">
                      {doctor.specialty}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {doctor.qualification}
                    </p>

                    <Link
                      href="/appointment"
                      tabIndex={-1}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#124B7A]"
                    >
                      Book Appointment <ArrowRight size={16} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setIsDoctorsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#124B7A] px-7 py-3 font-semibold text-[#124B7A] transition hover:bg-[#124B7A] hover:text-white"
            >
              View All Doctors <ArrowRight size={18} />
            </button>
          </div>

          {isDoctorsModalOpen && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-6"
              onClick={() => setIsDoctorsModalOpen(false)}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="doctors-modal-title"
                className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5 sm:px-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#20A464]">
                      Apex Hospital
                    </p>
                    <h2
                      id="doctors-modal-title"
                      className="mt-1 text-xl font-bold text-[#124B7A] sm:text-2xl"
                    >
                      Our Expert Doctors
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Meet our full team of specialists dedicated to your health and recovery.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsDoctorsModalOpen(false)}
                    aria-label="Close doctors list"
                    className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                  >
                    <X size={22} />
                  </button>
                </div>

                <div className="overflow-y-auto p-4 sm:p-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {doctors.map((doctor) => (
                      <div
                        key={doctor.name}
                        className="flex gap-4 rounded-xl border border-slate-200 bg-[#F7FAFC] p-4"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF7F0] text-[#20A464]">
                          <UserRound size={25} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-bold text-[#124B7A]">
                            {doctor.name}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-[#20A464]">
                            {doctor.specialty}
                          </p>
                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {doctor.qualification}
                          </p>
                          <Link
                            href="/appointment"
                            onClick={() => setIsDoctorsModalOpen(false)}
                            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#124B7A] hover:text-[#20A464]"
                          >
                            Book Appointment <ArrowRight size={15} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000"
              alt="Healthcare professional providing patient care"
              className="h-80 w-full rounded-2xl object-cover shadow-md"
            />
          </div>

          <div>
            <p className="font-bold uppercase tracking-widest text-[#20A464]">
              Why Choose Us
            </p>
            <h2 className="mt-4 text-3xl font-bold text-[#124B7A]">
              Healthcare Built Around You
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              We aim to provide compassionate healthcare in a welcoming
              environment with a focus on patient needs.
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex items-center gap-4">
                <ShieldCheck className="text-[#20A464]" size={28} />
                <span className="font-semibold text-[#124B7A]">Patient-focused approach</span>
              </div>
              <div className="flex items-center gap-4">
                <Stethoscope className="text-[#20A464]" size={28} />
                <span className="font-semibold text-[#124B7A]">Multispeciality healthcare</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="text-[#20A464]" size={28} />
                <span className="font-semibold text-[#124B7A]">Emergency support information</span>
              </div>
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#20A464]"
            >
              Learn More About Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>


      {/* Appointment CTA */}
      <section className="bg-[#F7FAFC] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl rounded-2xl bg-[#124B7A] px-6 py-12 text-center text-white shadow-lg md:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8BE0B2]">
            Your Health Matters
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Book Your Appointment Today
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/85">
            Schedule a consultation with our specialists in minutes.
            We are here to help you with your healthcare enquiries.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 rounded-lg bg-[#20A464] px-8 py-4 font-semibold text-white transition hover:bg-[#188653]"
            >
              Book Now <ArrowRight size={18} />
            </Link>

            <a
              href="https://wa.me/918447772830?text=Hello%20APEX%20HOSPITAL!%20I%20need%20help%20regarding%20my%20health."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#124B7A]"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </>
  );
}
