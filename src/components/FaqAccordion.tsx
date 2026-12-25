import { FAQS } from "@/data/site";

export default function FaqAccordion({ items = FAQS }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-[920px] space-y-3">
      {items.map((item, idx) => (
        <details
          key={item.q}
          open={idx === 0}
          className="faq-item overflow-hidden rounded-[18px] border border-[#E1E7EF] bg-white transition open:bg-[#F4F8FC]"
        >
          <summary className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[#0F1B2D] sm:text-lg">
            <span>{item.q}</span>
            <span
              aria-hidden="true"
              className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0F1B2D] text-white"
            >
              <span className="absolute h-0.5 w-3 rounded-full bg-white" />
              <span className="faq-plus-bar absolute h-3 w-0.5 rounded-full bg-white" />
            </span>
          </summary>
          <div className="px-6 pb-5 text-sm leading-relaxed text-[#4D585F] sm:text-[15px]">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
