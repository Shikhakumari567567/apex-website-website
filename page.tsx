import SectionTitle from "@/components/SectionTitle";
import {
  BedDouble,
  Ambulance,
  FlaskConical,
  Scan,
  Hospital,
  HeartPulse,
} from "lucide-react";

const facilities = [
  { icon: BedDouble, name: "Patient Rooms", desc: "Comfortable accommodation for patients." },
  { icon: Ambulance, name: "Emergency Services", desc: "Emergency assistance and care information." },
  { icon: FlaskConical, name: "Laboratory", desc: "Diagnostic and laboratory services." },
  { icon: Scan, name: "Imaging Services", desc: "Medical imaging and diagnostic support." },
  { icon: Hospital, name: "Modern Infrastructure", desc: "Designed to support patient care." },
  { icon: HeartPulse, name: "Critical Care", desc: "Specialized care facilities, subject to availability." },
];

export default function Facilities() {
  return (
    <>
      <section className="bg-[#124B7A] px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Our Facilities</h1>
        <p className="mt-5 text-white/80">Facilities designed to support quality healthcare.</p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          title="Hospital Facilities"
          subtitle="Learn about the facilities available at our hospital."
        />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map(({ icon: Icon, name, desc }) => (
            <div key={name} className="rounded-xl bg-white p-8 shadow-sm">
              <Icon size={42} className="text-[#20A464]" />
              <h2 className="mt-5 text-xl font-bold text-[#124B7A]">{name}</h2>
              <p className="mt-3 leading-7 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
