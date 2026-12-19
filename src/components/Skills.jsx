import { getConfigData } from "../data/configReader";
import { TECH_ICONS } from "../lib/tech-icons";
import Reveal from "./Reveal";

const ARC_OFFSETS = [6, -5, 3, -7];
const TILE_TILTS = [-10, -3, 4, 11];

function Preview({ title, category, brands = [] }) {
  return (
    <span
      aria-hidden="true"
      className="service-preview pointer-events-none absolute overflow-hidden rounded-xl border border-line bg-page"
    >
      <span className="relative flex h-28 items-center justify-center overflow-hidden bg-surface">
        {brands.map((brand, index) => {
          const Icon = TECH_ICONS[brand];
          if (!Icon) return null;
          return (
            <span
              key={brand}
              className="preview-tile grid size-12 place-items-center rounded-[10px] border border-line bg-page text-fg"
              style={{
                marginLeft: index ? "-14px" : 0,
                zIndex: brands.length - index,
                "--arc-y": `${ARC_OFFSETS[index % ARC_OFFSETS.length]}px`,
                "--tilt": `${TILE_TILTS[index % TILE_TILTS.length]}deg`,
                "--delay": `${index * 45}ms`,
              }}
            >
              <Icon aria-hidden="true" size={24} />
            </span>
          );
        })}
      </span>
      <span className="flex items-center justify-between gap-2 border-t border-line px-3.5 py-2.5">
        <span className="text-[15px] font-medium leading-none text-fg">{title}</span>
        <span className="text-[13px] leading-none text-label">{category}</span>
      </span>
    </span>
  );
}

export default function Skills() {
  const { skills, skillsIntro, skillsIntroPreview } = getConfigData();

  return (
    <section
      id="skills"
      aria-labelledby="skills-label"
      className="scroll-mt-20 pb-14 min-[810px]:pb-16"
    >
      <div className="shell flex flex-col">
        <Reveal as="ul" delay={80} className="services-list flex flex-col gap-4">
          <li className="group relative -mx-2 rounded-xl px-2 py-1.5">
            <h2
              id="skills-label"
              className="text-[19px] font-medium leading-7 tracking-[-0.01em] text-fg"
            >
              Skills
            </h2>
            <p className="text-pretty text-body-copy text-body">{skillsIntro}</p>
            {skillsIntroPreview && <Preview {...skillsIntroPreview} />}
          </li>
          {skills.map(({ title, detail, category, brands }) => (
            <li key={title} className="group relative -mx-2 rounded-xl px-2 py-1.5">
              <h3 className="text-[19px] font-medium leading-7 tracking-[-0.01em] text-fg">
                {title}
              </h3>
              <p className="text-pretty text-[16px] leading-[26px] tracking-[-0.01em] text-label">
                {detail}
              </p>
              <Preview title={title} category={category} brands={brands} />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
