import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GooeyNavbar, measureLabelWidth } from "./gooey-navbar";

const NAV_ITEMS = [
  { label: "Home", link: "/" },
  { label: "About", link: "/#about" },
  { label: "Skills", link: "/#skills" },
  { label: "Projects", link: "/#projects" },
  { label: "Achievements", link: "/#achievements" },
  { label: "Contact", link: "/#contact" },
];

// Nav sizes from largest to smallest. The largest one that fits the screen is
// used, so the bar never gets clipped on small phones or narrow tablets.
// Pill height = fontSize + 2 * paddingY, kept at about 40px for easy tapping.
const NAV_SIZES = [
  { fontSize: 15, paddingX: 14, paddingY: 13, gap: 4, neighborPush: 10 },
  { fontSize: 13, paddingX: 11, paddingY: 14, gap: 3, neighborPush: 8 },
  { fontSize: 11, paddingX: 8, paddingY: 15, gap: 2, neighborPush: 6 },
  { fontSize: 9.5, paddingX: 6, paddingY: 15, gap: 2, neighborPush: 5 },
  { fontSize: 8.5, paddingX: 4.5, paddingY: 16, gap: 2, neighborPush: 4 },
];

function navWidth(size) {
  const pills = NAV_ITEMS.reduce(
    (sum, item) => sum + Math.ceil(measureLabelWidth(item.label, size.fontSize) + size.paddingX * 2),
    0,
  );
  // gaps between pills + room for the active pill pushing both neighbours
  return pills + size.gap * (NAV_ITEMS.length - 1) + size.neighborPush * 2;
}

function pickNavSize() {
  const room = window.innerWidth - 24; // 12px side gutters
  return NAV_SIZES.find((size) => navWidth(size) <= room) ?? NAV_SIZES[NAV_SIZES.length - 1];
}

function useFittingNavSize() {
  const [size, setSize] = useState(pickNavSize);

  useEffect(() => {
    const update = () => setSize(pickNavSize());
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    // re-measure once the Geist web font has loaded
    document.fonts?.ready.then(update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return size;
}

function getActiveIndex(pathname, hash) {
  if (pathname !== "/" || !hash) return 0;
  const index = NAV_ITEMS.findIndex((item) => item.link === `/${hash}`);
  return index < 0 ? 0 : index;
}

function scrollToHash(hash) {
  const id = hash.replace("#", "");
  if (!id) return;
  const reduceMotion = window
    .matchMedia("(prefers-reduced-motion: reduce)")
    .matches;
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeIndex = getActiveIndex(location.pathname, location.hash);
  const [scrolled, setScrolled] = useState(false);
  const size = useFittingNavSize();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const timer = window.setTimeout(() => scrollToHash(location.hash), 80);
    return () => window.clearTimeout(timer);
  }, [location.key, location.hash, location.pathname]);

  function handleSelect(_index, item) {
    const current = location.pathname + location.hash;
    if (item.link === current) {
      if (location.hash) {
        scrollToHash(location.hash);
      } else {
        const reduceMotion = window
          .matchMedia("(prefers-reduced-motion: reduce)")
          .matches;
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
      return;
    }
    navigate(item.link);
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-24 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "color-mix(in srgb, var(--page) 50%, transparent)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          maskImage: "linear-gradient(to bottom, black 35%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black 35%, transparent)",
        }}
      />
      <div className="relative flex justify-center px-3 pt-3 sm:pt-4">
        <div className="pointer-events-auto">
          <GooeyNavbar
            items={NAV_ITEMS}
            activeIndex={activeIndex}
            onSelect={handleSelect}
            pillColor="var(--primary)"
            textColor="var(--nav-fg)"
            hoverTextColor="var(--nav-fg)"
            fontSize={size.fontSize}
            paddingX={size.paddingX}
            paddingY={size.paddingY}
            cornerRadius={999}
            gap={size.gap}
            neighborPush={size.neighborPush}
          />
        </div>
      </div>
    </div>
  );
}
