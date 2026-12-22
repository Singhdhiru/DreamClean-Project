import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";

import {
  Baby,
  BadgeCheck,
  Building2,
  CarFront,
  Check,
  ChefHat,
  ChevronDown,
  Clock,
  HandHeart,
  HeartHandshake,
  House,
  ShieldCheck,
  Shirt,
  Sparkles,
  SprayCan,
  Stethoscope,
} from "lucide-react";

import { useServices } from "../hooks/useSiteContent.js";
import { cn } from "../lib/utils.js";

// Responsibilities shown on a collapsed card; "View full details" shows all.
const VISIBLE_TASKS = 3;

// Uploaded images can be any shape. Wide photos fill the card's frame; images
// narrower than this (portrait or square flyers, often with text on them) are
// shown whole on a soft backdrop made from the same image, so nothing is cut.
const FILL_MIN_RATIO = 1.2;

// Icon names a service can use; the admin panel offers the same list.
const SERVICE_ICONS = {
  sparkles: Sparkles,
  house: House,
  baby: Baby,
  "heart-handshake": HeartHandshake,
  stethoscope: Stethoscope,
  "hand-heart": HandHeart,
  "chef-hat": ChefHat,
  "car-front": CarFront,
  "spray-can": SprayCan,
  shirt: Shirt,
  building: Building2,
};

// Each group has its own accent so the two families of services read apart
// at a glance: brand blue for household help, brand violet for care.
// Grids are chosen so every row is full: 3 household cards per row from lg,
// 4 care cards per row from xl (2 per row below).
const SERVICE_GROUPS = [
  {
    id: "home",
    title: "Household help",
    description:
      "Cleaning, cooking and driving, so your home runs smoothly every day.",
    grid: "sm:grid-cols-2 lg:grid-cols-3",
    accent: {
      dot: "bg-blue-600",
      chipIcon: "text-blue-600 dark:text-blue-400",
      badge: "text-blue-600",
      check: "text-blue-600 dark:text-blue-400",
      link: "text-blue-700 hover:text-blue-900 focus-visible:outline-blue-600 dark:text-blue-300 dark:hover:text-blue-200",
    },
  },
  {
    id: "care",
    title: "Care at home",
    description:
      "Dedicated caregivers for newborns, children, elders and patients.",
    grid: "sm:grid-cols-2 xl:grid-cols-4",
    accent: {
      dot: "bg-violet-600",
      chipIcon: "text-violet-600 dark:text-violet-400",
      badge: "text-violet-600",
      check: "text-violet-600 dark:text-violet-400",
      link: "text-violet-700 hover:text-violet-900 focus-visible:outline-violet-600 dark:text-violet-300 dark:hover:text-violet-200",
    },
  },
];

const WHY_CHOOSE_US = [
  {
    icon: ShieldCheck,
    title: "Verified Professionals",
    text: "All our staff are thoroughly vetted, trained, and certified professionals with years of experience.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    text: "Round-the-clock customer support to address any concerns or emergency requirements.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Guarantee",
    text: "We guarantee satisfaction with our services. Not happy? We'll make it right.",
  },
];

function serviceAnchor(service) {
  return `service-${service.id}`;
}

function scrollToService(service) {
  const target = document.getElementById(serviceAnchor(service));
  if (!target) return;
  const reduceMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  // Once the scroll has (roughly) arrived, ring the card so it is clear
  // which one the shortcut picked.
  window.setTimeout(
    () => {
      target.removeAttribute("data-flash");
      void target.offsetWidth; // restart the ring if it was already showing
      target.setAttribute("data-flash", "");
      window.setTimeout(() => target.removeAttribute("data-flash"), 1500);
    },
    reduceMotion ? 0 : 550
  );
}

/**
 * Cards still below the fold wait hidden and rise in, one after another,
 * as they scroll into view. Cards already on screen are left alone, and
 * without IntersectionObserver nothing is hidden.
 */
function useStaggerReveal(itemKey) {
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid || typeof IntersectionObserver === "undefined") return;

    const cards = [...grid.children];
    const pending = cards.filter(
      (card) =>
        !card.hasAttribute("data-reveal") &&
        card.getBoundingClientRect().top > window.innerHeight * 0.9
    );
    if (pending.length === 0) return;
    pending.forEach((card) => card.setAttribute("data-reveal", "pending"));

    const observer = new IntersectionObserver(
      (entries) => {
        // Cards arriving together (one row) are staggered left to right.
        const arriving = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target)
          .sort((a, b) => cards.indexOf(a) - cards.indexOf(b));
        arriving.forEach((card, i) => {
          card.style.setProperty("--svc-delay", `${Math.min(i, 4) * 90}ms`);
          card.setAttribute("data-reveal", "in");
          observer.unobserve(card);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    pending.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
      // Never leave a card hidden if the grid changes before it is seen.
      pending.forEach((card) => {
        if (card.getAttribute("data-reveal") === "pending") {
          card.removeAttribute("data-reveal");
        }
      });
    };
  }, [itemKey]);

  return gridRef;
}

function ServiceCard({ service, group, isWide }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const Icon = SERVICE_ICONS[service.icon] ?? Sparkles;
  const { accent } = group;
  const tasks = service.responsibilities ?? [];
  const shownTasks = expanded ? tasks : tasks.slice(0, VISIBLE_TASKS);
  const [showWhole, setShowWhole] = useState(false);

  const checkImageShape = useCallback((img) => {
    if (!img?.naturalWidth) return;
    setShowWhole(img.naturalWidth / img.naturalHeight < FILL_MIN_RATIO);
  }, []);
  // A cached image can finish loading before onLoad is attached.
  const imageRef = useCallback(
    (img) => {
      if (img?.complete) checkImageShape(img);
    },
    [checkImageShape]
  );

  return (
    <article
      id={serviceAnchor(service)}
      className={cn(
        "svc-card group relative flex scroll-mt-28 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 transition duration-300 ease-out",
        "shadow-[0_1px_2px_rgb(15_23_42/0.04),0_8px_24px_-14px_rgb(15_23_42/0.14)]",
        "hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgb(15_23_42/0.04),0_20px_40px_-20px_rgb(15_23_42/0.3)] hover:ring-slate-300/80",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        "dark:bg-gray-800 dark:ring-white/10 dark:hover:ring-white/20",
        isWide && "sm:col-span-2 sm:max-lg:flex-row lg:col-span-1"
      )}
    >
      {/* Photo: fixed height so every card lines up, whatever its width */}
      <div
        className={cn(
          "svc-photo relative h-44 shrink-0 overflow-hidden bg-slate-100 sm:h-48 dark:bg-gray-700",
          isWide && "sm:max-lg:h-auto sm:max-lg:w-2/5"
        )}
      >
        {service.image ? (
          <>
            {showWhole && (
              // Soft fill behind an image shown whole, from the same picture.
              <>
                <img
                  src={service.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl"
                />
                <div
                  className="absolute inset-0 bg-white/35 dark:bg-gray-900/45"
                  aria-hidden="true"
                />
              </>
            )}
            <img
              ref={imageRef}
              src={service.image}
              alt={service.imageAlt || service.title}
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              onLoad={(e) => checkImageShape(e.currentTarget)}
              className={cn(
                "absolute inset-0 h-full w-full transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                showWhole
                  ? "object-contain p-2 drop-shadow-[0_8px_18px_rgb(15_23_42/0.28)] group-hover:scale-[1.02]"
                  : cn(
                      "object-cover object-[center_22%] group-hover:scale-[1.03]",
                      isWide && "sm:max-lg:object-[75%_center]"
                    )
              )}
            />
          </>
        ) : (
          // A service added without a photo yet: a quiet tile with its icon.
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-gray-700",
              accent.chipIcon
            )}
          >
            <Icon
              className="h-14 w-14 opacity-40"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        )}
        <span
          className="svc-glint pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          aria-hidden="true"
        />
        <span
          className={cn(
            "absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 shadow-[0_2px_8px_-2px_rgb(15_23_42/0.3)] dark:bg-gray-900/90",
            accent.badge,
            // In the narrow side-by-side frame a whole image reaches the
            // corner, so the badge would cover its text.
            showWhole && isWide && "sm:max-lg:hidden"
          )}
        >
          <Icon
            className="h-[18px] w-[18px]"
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h4 className="text-lg leading-snug font-semibold tracking-tight text-slate-900 dark:text-white">
          {service.title}
        </h4>

        <div id={detailsId}>
          <p
            className={cn(
              "mt-2 text-sm leading-6 text-slate-600 dark:text-gray-300",
              !expanded && "line-clamp-2"
            )}
          >
            {service.description}
          </p>

          {tasks.length > 0 && (
            <div className="mt-4 border-t border-slate-100 pt-4 dark:border-white/10">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-gray-400">
                Key responsibilities
                <span className="ml-1.5 font-medium text-slate-400 tabular-nums dark:text-gray-500">
                  · {tasks.length}
                </span>
              </p>
              <ul className="mt-3 space-y-2">
                {shownTasks.map((task, i) => (
                  <li
                    key={task}
                    className={cn(
                      "flex items-start gap-2.5 text-sm leading-5 text-slate-700 dark:text-gray-300",
                      i >= VISIBLE_TASKS &&
                        "animate-in fade-in fill-mode-both motion-safe:slide-in-from-top-1 duration-300"
                    )}
                    style={
                      i >= VISIBLE_TASKS
                        ? { animationDelay: `${(i - VISIBLE_TASKS) * 45}ms` }
                        : undefined
                    }
                  >
                    <Check
                      className={cn("mt-0.5 h-4 w-4 shrink-0", accent.check)}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span
                      className={cn("min-w-0", !expanded && "truncate")}
                      title={expanded ? undefined : task}
                    >
                      {task}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((open) => !open)}
          aria-expanded={expanded}
          aria-controls={detailsId}
          className={cn(
            "mt-4 inline-flex items-center gap-1 self-start rounded-md text-sm font-semibold transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-4",
            accent.link
          )}
        >
          {expanded ? "Show less" : "View full details"}
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-300 motion-reduce:transition-none",
              expanded && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}

function ServiceGrid({ group, children }) {
  const gridRef = useStaggerReveal(group.items.map((s) => s.id).join(","));
  return (
    <div
      ref={gridRef}
      className={cn("grid items-start gap-5 lg:gap-6", group.grid)}
    >
      {children}
    </div>
  );
}

export default function Services() {
  // From the admin panel, or the built-in list until services are added there.
  const services = useServices();

  const groups = SERVICE_GROUPS.map((group) => ({
    ...group,
    items: services.filter(
      (service) => (service.category ?? "home") === group.id
    ),
  })).filter((group) => group.items.length > 0);

  return (
    <div className="selection:bg-blue-600 selection:text-white">
      {/* Intro + service overview */}
      <section className="px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-12">
            <h2 className="text-4xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Our{" "}
              <span className="text-blue-600 dark:text-blue-400">Services</span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-slate-600 lg:justify-self-end lg:pb-1.5 dark:text-gray-300">
              Professional and reliable care services tailored to meet your
              family's needs. From housekeeping to specialized care, we've got
              you covered.
            </p>
          </div>

          <nav aria-label="Jump to a service" className="mt-10">
            <ul className="-mx-4 flex snap-x scroll-px-4 [scrollbar-width:none] gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {groups.flatMap((group) =>
                group.items.map((service) => {
                  const Icon = SERVICE_ICONS[service.icon] ?? Sparkles;
                  return (
                    <li key={service.id} className="shrink-0 snap-start">
                      <button
                        type="button"
                        onClick={() => scrollToService(service)}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-slate-700 shadow-[0_1px_2px_rgb(15_23_42/0.06)] ring-1 ring-slate-200 transition hover:text-slate-900 hover:ring-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-gray-800 dark:text-gray-200 dark:ring-white/10 dark:hover:text-white dark:hover:ring-white/25"
                      >
                        <Icon
                          className={cn("h-4 w-4", group.accent.chipIcon)}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {service.title}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </nav>
        </div>
      </section>

      {/* Service groups */}
      <section className="px-4 pt-14 pb-20 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-16 sm:space-y-20">
          {groups.map((group) => (
            <div key={group.id}>
              <div className="mb-8 flex flex-col gap-2 border-b border-slate-900/10 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8 dark:border-white/10">
                <h3 className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  <span
                    className={cn("h-2.5 w-2.5 rounded-full", group.accent.dot)}
                    aria-hidden="true"
                  />
                  {group.title}
                </h3>
                <p className="max-w-lg text-[0.9375rem] leading-relaxed text-balance text-slate-600 sm:text-right dark:text-gray-400">
                  {group.description}
                </p>
              </div>

              <ServiceGrid group={group}>
                {group.items.map((service, index) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    group={group}
                    isWide={
                      group.items.length % 2 === 1 &&
                      index === group.items.length - 1
                    }
                  />
                ))}
              </ServiceGrid>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 px-6 py-12 text-white shadow-[0_30px_60px_-30px_rgb(30_58_138/0.55)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Why Choose Our Services?
          </h2>

          <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {WHY_CHOOSE_US.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-white/15 pt-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                  <Icon
                    className="h-6 w-6 text-blue-100"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-blue-100/90">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
