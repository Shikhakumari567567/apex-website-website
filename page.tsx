"use client";

import { useEffect, useState } from "react";
import { CalendarCheck } from "lucide-react";

export default function Appointment() {
  const [submitted, setSubmitted] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="bg-[#124B7A] px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Book an Appointment</h1>
        <p className="mt-5 text-white/80">
          Request an appointment with our healthcare team.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <div className="rounded-2xl bg-white p-7 shadow-lg md:p-10">
          <div className="mb-8 flex items-center gap-4">
            <CalendarCheck size={42} className="text-[#20A464]" />
            <div>
              <h2 className="text-2xl font-bold text-[#124B7A]">
                Appointment Request
              </h2>
              <p className="text-sm text-slate-500">
                Fill in your details below.
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="rounded-lg border border-[#20A464] bg-[#F7FAFC] p-6">
              <h3 className="font-bold text-[#124B7A]">Request form completed</h3>
              <p className="mt-2 text-slate-600">
                This is a frontend demo. Your information has not been sent to
                the hospital. Please contact reception to confirm an appointment.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-5 font-semibold text-[#20A464]"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block font-semibold">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-2 block font-semibold">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                    placeholder="Enter email"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block font-semibold">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="department" className="mb-2 block font-semibold">
                    Department *
                  </label>
                  <select
                    id="department"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  >
                    <option value="" disabled>Select department</option>
                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Orthopedics</option>
                    <option>Pediatrics</option>
                    <option>General Medicine</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="date" className="mb-2 block font-semibold">
                    Preferred Date *
                  </label>
                  <input
                    id="date"
                    type="date"
                    required
                    min={today || undefined}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-semibold">
                  Additional Information
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  placeholder="Enter your message"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#20A464] py-4 font-bold text-white hover:bg-[#188653]"
              >
                Submit Appointment Request
              </button>

              <p className="text-center text-xs text-slate-500">
                Demo form only. Submission does not create a real appointment.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
