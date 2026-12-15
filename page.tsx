import SectionTitle from "@/components/SectionTitle";
import {
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Eye,
  Activity,
  Microscope,
} from "lucide-react";

const specialities = [
  { icon: HeartPulse, name: "Cardiology", desc: "Healthcare services focused on heart health." },
  { icon: Brain, name: "Neurology", desc: "Medical care related to the nervous system." },
  { icon: Bone, name: "Orthopedics", desc: "Care for bones, joints and muscles." },
  { icon: Baby, name: "Pediatrics", desc: "Healthcare services for children." },
  { icon: Stethoscope, name: "General Medicine", desc: "General medical consultation and care." },
  { icon: Eye, name: "Ophthalmology", desc: "Eye health and vision care." },
  { icon: Activity, name: "Physiotherapy", desc: "Rehabilitation and movement support." },
  { icon: Microscope, name: "Diagnostics", desc: "Laboratory and diagnostic services." },
];

export default function Specialities() {
  return (
    <>
      <section className="bg-[#124B7A] px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">Medical Specialities</h1>
        <p className="mt-5 text-white/80">Healthcare across different medical disciplines.</p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          title="Our Specialities"
          subtitle="Explore the medical departments and services listed below."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specialities.map(({ icon: Icon, name, desc }) => (
            <div key={name} className="rounded-xl border border-slate-100 bg-white p-7 shadow-sm hover:shadow-lg">
              <Icon size={40} className="text-[#20A464]" />
              <h2 className="mt-5 text-xl font-bold text-[#124B7A]">{name}</h2>
              <p className="mt-3 leading-7 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
