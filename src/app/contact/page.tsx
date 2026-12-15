import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <>
      <section className="bg-[#124B7A] px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Contact Us</h1>
        <p className="mt-5 text-white/80">We are here to help you with your enquiries.</p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-[#124B7A]">Get In Touch</h2>
          <p className="mt-4 leading-8 text-slate-600">
            Contact our hospital team for appointment enquiries, general
            information and assistance.
          </p>

          <div className="mt-9 space-y-7">
            <div className="flex gap-4">
              <MapPin className="text-[#20A464]" size={28} />
              <div>
                <h3 className="font-bold text-[#124B7A]">Address</h3>
                <p className="mt-2 text-slate-600">Add your verified hospital address here.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="text-[#20A464]" size={28} />
              <div>
                <h3 className="font-bold text-[#124B7A]">Phone</h3>
                <p className="mt-2 text-slate-600">+91 12345 67890</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="text-[#20A464]" size={28} />
              <div>
                <h3 className="font-bold text-[#124B7A]">Email</h3>
                <p className="mt-2 text-slate-600">info@apexhospital.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="text-[#20A464]" size={28} />
              <div>
                <h3 className="font-bold text-[#124B7A]">Emergency</h3>
                <p className="mt-2 text-slate-600">Confirm emergency contact details with the hospital.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-md">
          <h2 className="text-2xl font-bold text-[#124B7A]">Send an Enquiry</h2>
          <form action="mailto:info@apexhospital.com" method="post" encType="text/plain" className="mt-7 space-y-5">
            <div>
              <label htmlFor="contact-name" className="mb-2 block font-medium">Full Name</label>
              <input id="contact-name" name="Name" required className="w-full rounded-lg border border-slate-300 px-4 py-3" placeholder="Enter your name" />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block font-medium">Email</label>
              <input id="contact-email" name="Email" type="email" required className="w-full rounded-lg border border-slate-300 px-4 py-3" placeholder="Enter your email" />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block font-medium">Message</label>
              <textarea id="contact-message" name="Message" required rows={5} className="w-full rounded-lg border border-slate-300 px-4 py-3" placeholder="Write your message" />
            </div>
            <button className="w-full rounded-lg bg-[#20A464] py-4 font-semibold text-white hover:bg-[#188653]">
              Send Enquiry
            </button>
          </form>
          <p className="mt-3 text-xs text-slate-500">
            This basic form opens the visitor's configured email application. It does not store enquiries on a server.
          </p>
          <Link href="/appointment" className="mt-5 inline-block text-sm font-semibold text-[#124B7A]">
            Need an appointment? Book here.
          </Link>
        </div>
      </section>
    </>
  );
}
