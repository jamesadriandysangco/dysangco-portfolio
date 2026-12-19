import { useEffect, useRef, useState } from "react";
import { FiGlobe, FiMaximize2, FiX } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import Reveal from "./Reveal";
import Dither from "./Dither";
import Lightbox from "./Lightbox";

function tint(hex, factor) {
  let value = String(hex ?? "").replace("#", "");
  if (value.length === 3) value = value.split("").map((part) => part + part).join("");
  if (!/^[0-9a-f]{6}$/i.test(value)) return "#0a0a0a";
  const channel = (offset) => {
    const part = parseInt(value.slice(offset, offset + 2), 16);
    return Math.round(part * factor)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(0)}${channel(2)}${channel(4)}`;
}

function cardPalette(colors = []) {
  const [primary, secondary, tertiary] = colors;
  const palette = ["#0a0a0a", tint(primary, 0.06), tint(primary, 0.15)];
  if (secondary) palette.push(tint(secondary, 0.3));
  if (tertiary) palette.push(tint(tertiary, 0.34));
  return palette;
}

function ArrowButton({ direction, disabled, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="tap-target grid size-7 place-items-center rounded-full bg-surface text-fg transition-[background-color,opacity] duration-200 hover:bg-surface-hover disabled:pointer-events-none disabled:opacity-35"
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3">
        <path
          d={direction === "prev" ? "M9.5 3.5 5 8l4.5 4.5" : "M6.5 3.5 11 8l-4.5 4.5"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

const PRIMARY_BUTTON =
  "group/btn relative inline-flex h-10 min-w-[84px] items-center justify-center gap-1.5 rounded-lg bg-white px-3.5 text-[15px] font-medium leading-none text-[#0a0a0a] outline-none transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 min-[810px]:h-11 min-[810px]:min-w-[92px] min-[810px]:text-[16px]";
const SECONDARY_BUTTON =
  "inline-flex h-10 min-w-[84px] items-center justify-center gap-1.5 rounded-lg border border-white/30 px-3.5 text-[15px] font-medium leading-none text-white outline-none transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0a0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 min-[810px]:h-11 min-[810px]:min-w-[92px] min-[810px]:text-[16px]";

/**
 * Horizontal strip of dithered cards. Each card shows an image, a name and a
 * meta line; clicking opens a panel with tags, a full-size view and optional
 * live / source links.
 */
export default function WorkStrip({ id, label, items, viewLabel = "View" }) {
  const trackRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRefs = useRef([]);
  const [openIndex, setOpenIndex] = useState(null);
  const [enlarged, setEnlarged] = useState(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [slider, setSlider] = useState({ size: 1, offset: 0 });

  function updateEdges() {
    const track = trackRef.current;
    if (!track) return;
    const startPadding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    setAtStart(track.scrollLeft <= startPadding + 1);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
    const max = track.scrollWidth - track.clientWidth;
    const size = Math.max(track.clientWidth / track.scrollWidth, 0.15);
    const progress = max > 0 ? Math.min(Math.max(track.scrollLeft / max, 0), 1) : 0;
    setSlider({ size, offset: progress * (1 - size) });
  }

  useEffect(() => {
    updateEdges();
    const frame = window.requestAnimationFrame(updateEdges);
    window.addEventListener("resize", updateEdges);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateEdges);
    };
  }, [items.length]);

  useEffect(() => {
    if (openIndex === null) return;
    panelRef.current?.focus();
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null || enlarged) return undefined;

    function handleKeyDown(event) {
      if (event.key !== "Escape") return;
      closeCard(openIndex);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openIndex, enlarged]);

  function closeCard(index) {
    setOpenIndex(null);
    window.requestAnimationFrame(() => {
      triggerRefs.current[index]?.focus();
    });
  }

  function closeLightbox() {
    setEnlarged(null);
  }

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-project-card]");
    const cardWidth = card ? card.getBoundingClientRect().width : 300;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction === "next" ? cardWidth + 12 : -(cardWidth + 12),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className="relative scroll-mt-20 pb-14 pt-9 min-[810px]:pb-16 min-[810px]:pt-12"
    >
      <div className="flex flex-col gap-[14px]">
        <Reveal className="shell flex min-h-[18px] items-center justify-between gap-4 min-[810px]:min-h-7">
          <h2 id={`${id}-label`} className="section-label">
            {label}
          </h2>
          <div className="hidden items-center gap-1.5 min-[810px]:flex">
            <ArrowButton
              direction="prev"
              label={`Previous ${label.toLowerCase()}`}
              disabled={atStart}
              onClick={() => move("prev")}
            />
            <ArrowButton
              direction="next"
              label={`Next ${label.toLowerCase()}`}
              disabled={atEnd}
              onClick={() => move("next")}
            />
          </div>
        </Reveal>

        <Reveal delay={110} className="w-full">
          <div
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label={label}
            onScroll={updateEdges}
            className="work-strip hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ring)]"
          >
            {items.map((item, index) => {
              const name = item.name;
              const isOpen = openIndex === index;
              const panelId = `${id}-details-${index}`;

              return (
                <article
                  key={name}
                  data-project-card
                  className="h-[280px] w-[min(320px,calc(100vw-48px))] shrink-0 snap-start min-[810px]:h-[460px] min-[810px]:w-[620px]"
                >
                  <div className="relative size-full rounded-2xl bg-[#0a0a0a]">
                    <button
                      type="button"
                      ref={(node) => {
                        triggerRefs.current[index] = node;
                      }}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? panelId : undefined}
                      aria-label={`Open details for ${name}`}
                      tabIndex={isOpen ? -1 : undefined}
                      className="group absolute inset-0 overflow-hidden rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                    >
                      <Dither
                        className="absolute inset-0"
                        palette={cardPalette(item.colors)}
                        backgroundColor="#0a0a0a"
                        pixelSize={3}
                        waveSpeed={0.035}
                        waveFrequency={2.2}
                        waveAmplitude={0.22}
                        scale={1.1}
                        ditherMode="bayer"
                        mouseRadius={0.3}
                        mouseStrength={0.65}
                        mouseEffect="erase"
                        trail={0.4}
                        clickRipple
                        intro
                      />
                      <span
                        className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-6 transition-opacity duration-200 min-[810px]:gap-4 ${
                          isOpen ? "opacity-0" : "opacity-100"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt=""
                          aria-hidden="true"
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="max-h-[160px] w-auto max-w-[min(280px,100%)] rounded-lg shadow-[0_16px_40px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] min-[810px]:max-h-[300px] min-[810px]:max-w-[540px] min-[810px]:rounded-xl"
                        />
                        <span className="flex flex-col items-center gap-1 text-center">
                          <span className="text-balance text-[15px] font-medium leading-tight tracking-[-0.01em] text-white/85 min-[810px]:text-[16px]">
                            {name}
                          </span>
                          <span className="max-w-[250px] text-balance text-[13px] leading-snug text-white/50 min-[810px]:max-w-[380px] min-[810px]:text-[14px]">
                            {item.meta}
                          </span>
                        </span>
                      </span>
                    </button>

                    {isOpen ? (
                      <div
                        id={panelId}
                        ref={panelRef}
                        role="group"
                        aria-label={`Details for ${name}`}
                        tabIndex={-1}
                        className="project-links-panel absolute inset-0 z-30 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]/90 outline-none"
                      >
                        <button
                          type="button"
                          onClick={() => closeCard(index)}
                          aria-label={`Close details for ${name}`}
                          className="tap-target absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full text-white/60 outline-none transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[810px]:right-3 min-[810px]:top-3"
                        >
                          <FiX aria-hidden="true" size={15} />
                        </button>

                        <div className="flex size-full flex-col items-center justify-center px-6">
                          <div className="flex flex-col items-center">
                            <span className="text-balance text-center text-[15px] font-medium leading-tight text-white/85 min-[810px]:text-[16px]">
                              {name}
                            </span>
                            <p className="mt-2 max-w-[250px] text-balance text-center text-[13px] leading-[1.5] text-white/50 min-[810px]:mt-2.5 min-[810px]:max-w-[360px] min-[810px]:text-[14px]">
                              {item.meta}
                            </p>
                            {item.tags?.length ? (
                              <ul
                                aria-label="Stack"
                                className="mt-3 flex max-w-[270px] flex-wrap justify-center gap-1 min-[810px]:mt-4 min-[810px]:max-w-[400px] min-[810px]:gap-1.5"
                              >
                                {item.tags.map((tag) => (
                                  <li
                                    key={tag}
                                    className="rounded-full border border-white/15 px-2 py-0.5 text-[12px] leading-[1.5] text-white/70 min-[810px]:text-[13px]"
                                  >
                                    {tag}
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                          <div className="mt-5 flex w-full items-center justify-center gap-2 min-[810px]:mt-6 min-[810px]:gap-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                setEnlarged({
                                  src: item.full ?? item.image,
                                  alt: item.alt ?? name,
                                  title: `${name} · ${item.meta}`,
                                })
                              }
                              aria-label={`${viewLabel}: ${name}`}
                              className={PRIMARY_BUTTON}
                            >
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 rounded-lg bg-black/10 opacity-0 transition-opacity duration-200 group-hover/btn:opacity-100 group-focus-visible/btn:opacity-100"
                              />
                              <FiMaximize2 aria-hidden="true" size={13} className="relative z-10" />
                              <span className="relative z-10">{viewLabel}</span>
                            </button>
                            {item.link ? (
                              <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Live site for ${name}`}
                                className={SECONDARY_BUTTON}
                              >
                                <FiGlobe aria-hidden="true" size={14} />
                                <span>Live</span>
                              </a>
                            ) : null}
                            {item.repo ? (
                              <a
                                href={item.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Source code for ${name}`}
                                className={SECONDARY_BUTTON}
                              >
                                <SiGithub aria-hidden="true" size={14} />
                                <span>Code</span>
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
          {slider.size < 1 ? (
            <div aria-hidden="true" className="touch-only shell mt-3">
              <div className="slide-track relative mx-auto h-[3px] w-24 overflow-hidden rounded-full">
                <div
                  className="slide-thumb absolute top-0 h-full rounded-full transition-[left] duration-75"
                  style={{ width: `${slider.size * 100}%`, left: `${slider.offset * 100}%` }}
                />
              </div>
            </div>
          ) : null}
        </Reveal>
      </div>
      <Lightbox image={enlarged} onClose={closeLightbox} />
    </section>
  );
}
