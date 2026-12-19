import { FiMail } from "react-icons/fi";
import { SiFacebook, SiGithub, SiLinkedin } from "react-icons/si";
import profile from "../assets/profile.webp";
import { getConfigData, getGmailComposeUrl } from "../data/configReader";
import SoundToggle from "./SoundToggle";
import ThemeToggle from "./ThemeToggle";

export const SOCIAL_ICONS = {
  SiGithub: { Icon: SiGithub, label: "GitHub" },
  SiLinkedin: { Icon: SiLinkedin, label: "LinkedIn" },
  SiFacebook: { Icon: SiFacebook, label: "Facebook" },
};

export function IconLink({ href, label, children, delay, external = true, reveal = true }) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${reveal ? "reveal " : ""}tap-target group relative grid size-8 place-items-center rounded-full text-fg transition-colors duration-150 hover:bg-hover focus-visible:bg-hover active:bg-hover min-[810px]:size-7`}
      style={delay !== undefined ? { "--delay": `${delay}ms` } : undefined}
    >
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-[var(--tooltip-bg)] px-2 py-0.5 text-[13px] leading-[1.45] text-[var(--tooltip-fg)] opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </a>
  );
}

const LINK_CLASS =
  "text-fg underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-fg";

export default function Profile() {
  const configData = getConfigData();

  return (
    <header id="home" className="scroll-mt-20 pb-0 pt-16 min-[810px]:pb-1 min-[810px]:pt-20">
      <div className="shell flex flex-col gap-6 min-[810px]:gap-7">
        <div className="flex flex-col gap-4">
          <div className="reveal flex items-center justify-between gap-4">
            <img
              src={profile}
              alt={`Photo of ${configData.name}`}
              width="128"
              height="128"
              fetchpriority="high"
              className="size-24 rounded-3xl object-cover object-top min-[810px]:size-32 min-[810px]:rounded-[28px]"
            />
            <div className="flex items-center gap-1">
              <SoundToggle />
              <ThemeToggle />
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <h1
              className="reveal text-balance break-words text-display text-fg"
              style={{ "--delay": "90ms" }}
            >
              {configData.greeting}
            </h1>
            <p
              className="reveal text-pretty text-display text-[var(--accent-text)]"
              style={{ "--delay": "140ms" }}
            >
              {configData.job}
            </p>
          </div>
        </div>

        <div
          className="reveal flex flex-wrap items-center gap-2.5 min-[810px]:gap-3"
          style={{ "--delay": "200ms" }}
        >
          <a
            href={getGmailComposeUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target group relative inline-flex h-8 items-center justify-center overflow-hidden rounded-full bg-primary px-3.5 text-[15px] font-medium leading-none text-primary-fg min-[810px]:h-7 min-[810px]:px-3"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[var(--primary-overlay)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <span className="relative z-10">Let&rsquo;s Talk</span>
          </a>
          <a
            href="#contact"
            className="tap-target inline-flex h-8 items-center justify-center rounded-full border border-line px-3.5 text-[15px] font-medium leading-none text-fg transition-colors duration-150 hover:bg-hover min-[810px]:h-7 min-[810px]:px-3"
          >
            Contact Me
          </a>

          <div className="flex items-center gap-1">
            {configData.social.map(({ icon, link }, index) => {
              const entry = SOCIAL_ICONS[icon];
              if (!entry) return null;
              const { Icon, label } = entry;
              return (
                <IconLink key={label} href={link} label={label} delay={260 + index * 40}>
                  <Icon aria-hidden="true" size={14} />
                </IconLink>
              );
            })}
            <IconLink
              href={`mailto:${configData.email}`}
              label="Email"
              delay={260 + configData.social.length * 40}
              external={false}
            >
              <FiMail aria-hidden="true" size={14} />
            </IconLink>
          </div>
        </div>

        <p
          className="reveal text-pretty text-body-copy text-body"
          style={{ "--delay": "320ms" }}
        >
          {configData.intro}
        </p>

        <p
          className="reveal text-[15px] leading-[1.6] text-label"
          style={{ "--delay": "380ms" }}
        >
          Not a Gmail user?{" "}
          <a href={`mailto:${configData.email}`} className={`tap-target inline-flex items-center ${LINK_CLASS}`}>
            Mail me from your own app
          </a>
        </p>
      </div>
    </header>
  );
}
