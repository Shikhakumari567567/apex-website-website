import SectionTitle from "@/components/SectionTitle";
import { HeartHandshake, ShieldCheck, Users, Award } from "lucide-react";

const values = [
  { icon: HeartHandshake, title: "Compassion", desc: "We believe every patient deserves respectful and caring treatment." },
  { icon: ShieldCheck, title: "Patient Safety", desc: "We prioritize safety, quality and responsible healthcare." },
  { icon: Users, title: "Teamwork", desc: "Our healthcare professionals work together for better care." },
  { icon: Award, title: "Excellence", desc: "We continuously aim to improve our healthcare services." },
];

export default function About() {
  return (
    <>
      <section className="bg-[#124B7A] px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">About Apex Hospital</h1>
        <p className="mx-auto mt-5 max-w-2xl text-white/80">
          Committed to compassionate healthcare and patient well-being.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <img
          src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1000"
          alt="Modern healthcare facility"
          className="h-96 w-full rounded-2xl object-cover"
        />
        <div>
          <p className="font-semibold text-[#20A464]">WHO WE ARE</p>
          <h2 className="mt-3 text-3xl font-bold text-[#124B7A]">
            Caring For People, Every Step of the Way
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            Apex Hospital is designed around a simple commitment: to make
            healthcare more accessible, understandable and patient-focused.
            Our goal is to connect patients with medical professionals and
            appropriate healthcare services.
          </p>
          <p className="mt-4 leading-8 text-slate-600">
            We aim to provide a welcoming environment where patients and
            families feel informed, respected and supported.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title="Our Core Values" subtitle="The principles that guide our approach to healthcare." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-slate-100 p-7 shadow-sm">
                <Icon size={36} className="text-[#20A464]" />
                <h3 className="mt-5 text-xl font-bold text-[#124B7A]">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
