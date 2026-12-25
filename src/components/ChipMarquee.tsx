import { TECH_CHIPS, TOOLING_CHIPS } from "@/data/site";

export default function ChipMarquee() {
  const rowA = [...TECH_CHIPS, ...TECH_CHIPS];
  const rowB = [...TOOLING_CHIPS, ...TOOLING_CHIPS];

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10" aria-label="Technologies and tooling">
      <div className="marquee-wrapper overflow-hidden rounded-[24px] border border-[#E1E7EF] bg-[#F4F8FC] py-6">
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-left flex w-max gap-3">
            {rowA.map((chip, i) => (
              <span
                key={`a-${chip}-${i}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E1E7EF] bg-white px-4 py-2 text-sm font-semibold text-[#0F1B2D] shadow-xs"
              >
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="marquee-mask mt-3 overflow-hidden">
          <div className="marquee-right flex w-max gap-3">
            {rowB.map((chip, i) => (
              <span
                key={`b-${chip}-${i}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E1E7EF] bg-white px-4 py-2 text-sm font-semibold text-[#0F1B2D] shadow-xs"
              >
                <span className="h-2 w-2 rounded-full bg-[#5E9E4A]" aria-hidden="true" />
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
