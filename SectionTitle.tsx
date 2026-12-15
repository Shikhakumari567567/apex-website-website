type Props = {
  title: string;
  subtitle: string;
};

export default function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="mb-10 text-center">
      <p className="mb-3 font-semibold uppercase tracking-widest text-[#20A464]">
        Apex Hospital
      </p>
      <h2 className="text-3xl font-bold text-[#124B7A] md:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
        {subtitle}
      </p>
    </div>
  );
}
