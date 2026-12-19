import { FiMail } from "react-icons/fi";
import { getConfigData } from "../data/configReader";
import { IconLink, SOCIAL_ICONS } from "./Profile";
import Reveal from "./Reveal";

export default function Contact() {
  const configData = getConfigData();

  const rows = [
    {
      label: "Call",
      value: configData.phone,
      href: configData.phone ? `tel:${configData.phoneTel}` : null,
    },
    { label: "Email", value: configData.email, href: `mailto:${configData.email}` },
    { label: "Based in", value: configData.location },
  ].filter((row) => row.value);

  return (
    <section
      id="contact"
      aria-labelledby="contact-label"
      className="scroll-mt-20 pb-2"
    >
      <div className="shell flex flex-col">
        <Reveal as="h2" id="contact-label" className="section-label">
          Contact Me
        </Reveal>

        <Reveal as="ul" delay={80} className="stack-list mt-3 flex flex-col gap-[2px]">
          {rows.map(({ label, value, href }) => (
            <li key={label} className="relative flex min-h-[36.8px] items-center gap-2.5">
              <span className="relative z-10 shrink-0 text-body-copy text-label">{label}</span>
              <span
                aria-hidden="true"
                className="relative z-10 mx-1 min-w-4 flex-1 border-b border-dotted [border-color:var(--dotted)]"
              />
              {href ? (
                <a
                  href={href}
                  className="tap-target relative z-10 inline-flex min-w-0 items-center justify-end break-all text-right text-body-copy text-fg underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-fg min-[400px]:break-normal"
                >
                  {value}
                </a>
              ) : (
                <span className="relative z-10 text-right text-body-copy text-fg">{value}</span>
              )}
            </li>
          ))}
        </Reveal>

        <Reveal
          delay={140}
          className="mt-5 flex flex-col gap-3 min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between"
        >
          <p className="text-pretty text-body-copy text-body min-[810px]:max-w-[60%]">
            {configData.contactNote}
          </p>
          <div className="-ml-1.5 flex items-center gap-1 min-[810px]:ml-0">
            {configData.social.map(({ icon, link }) => {
              const entry = SOCIAL_ICONS[icon];
              if (!entry) return null;
              const { Icon, label } = entry;
              return (
                <IconLink key={label} href={link} label={label} reveal={false}>
                  <Icon aria-hidden="true" size={14} />
                </IconLink>
              );
            })}
            <IconLink
              href={`mailto:${configData.email}`}
              label="Email"
              external={false}
              reveal={false}
            >
              <FiMail aria-hidden="true" size={14} />
            </IconLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
