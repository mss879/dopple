'use client';

const logos = [
  'Notion',
  'Figma',
  'Webflow',
  'Linear',
  'Superhuman',
  'Ramp',
];

export default function CustomersSection() {
  const repeatedLogos = [...logos, ...logos];

  return (
    <section className="relative w-full border-t border-white/10 bg-black py-16 text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Customers</p>
        <p className="text-xl font-medium text-white/80 md:text-2xl">
          Powering teams inside the world’s most innovative companies.
        </p>
      </div>

      <div className="mt-10 overflow-hidden">
        <div className="flex gap-8 py-4" aria-hidden="true">
          <div className="logo-marquee flex items-center gap-12">
            {repeatedLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="shrink-0 rounded-full border border-white/10 px-8 py-4 text-lg font-semibold tracking-wide text-white/70"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
