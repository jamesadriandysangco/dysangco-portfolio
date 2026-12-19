import { getConfigData } from "../data/configReader";
import Reveal from "./Reveal";

export default function About() {
  const { about, timeline } = getConfigData();

  return (
    <section
      id="about"
      aria-labelledby="about-label"
      className="scroll-mt-20 pb-5 min-[810px]:pb-7"
    >
      <div className="shell flex flex-col">
        <Reveal as="h2" id="about-label" className="section-label">
          About Me
        </Reveal>
        <Reveal
          delay={60}
          className="mt-3 flex flex-col gap-4 text-body-copy text-body min-[810px]:gap-5"
        >
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-pretty">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal
          as="ol"
          delay={120}
          aria-label="Timeline"
          className="stack-list mt-6 flex flex-col gap-[2px]"
        >
          {timeline.map(({ year, items }) => (
            <li key={year} className="relative flex items-start gap-2.5 py-2">
              <span className="relative z-10 w-12 shrink-0 text-body-copy font-medium tabular-nums text-fg">
                {year}
              </span>
              <span
                aria-hidden="true"
                className="relative z-10 mt-[13px] w-4 shrink-0 border-b border-dotted [border-color:var(--dotted)] min-[810px]:w-8"
              />
              <ul className="relative z-10 flex min-w-0 flex-col">
                {items.map((item) => (
                  <li key={item} className="text-pretty text-body-copy text-label">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
