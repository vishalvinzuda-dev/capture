"use client";

import { type CSSProperties, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { JourneyItem, TimelineProps } from "./timeline";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
}

/**
 * Mobile-first vertical 8-stage progression timeline.
 * Renders natural vertical scrolling with a scroll-scrubbed progress spine
 * and readable card typography, keeping desktop Timeline completely untouched.
 */
export default function MobileTimeline({
  title = "8-Stage Progression",
  periodLabel = "Stage 01 — Stage 08 · Unified Engine",
  textColor = "#18181b",
  mutedTextColor = "#52525b",
  activeColor = "#F9BA1D",
  backgroundColor = "#ffffff",
  imageUrl = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  imageAlt = "Capture Creatives 8-Stage Progression Workflow",
  items = [],
}: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const timelineItems: JourneyItem[] = items;

  useLayoutEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    const line = progressLineRef.current;
    if (!container || !track || !line) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(line, { scaleY: 1 });
        gsap.set(".mobile-stage-card", { opacity: 1, y: 0 });
        gsap.set(".mobile-stage-dot", { scale: 1 });
        return;
      }

      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top 75%",
            end: "bottom 70%",
            scrub: true,
          },
        },
      );

      const cards = gsap.utils.toArray<HTMLElement>(".mobile-stage-card", container);
      cards.forEach((card) => {
        const dot = card.querySelector<HTMLElement>(".mobile-stage-dot");

        gsap.fromTo(
          card,
          { opacity: 0.35, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          },
        );

        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0.65 },
            {
              scale: 1,
              duration: 0.35,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: card,
                start: "top 82%",
                toggleActions: "play none none reverse",
              },
            },
          );
        }
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, timelineItems.length]);

  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };

  return (
    <div
      ref={containerRef}
      id="journey"
      className="w-full px-4 pb-16 pt-2"
      style={sectionStyle}
    >
      <div className="max-w-xl mx-auto">
        {/* Visual Hero Card */}
        <div className="rounded-2xl overflow-hidden border border-neutral-200/90 shadow-sm mb-6 bg-neutral-100">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={imageUrl}
              alt={imageAlt}
              draggable={false}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-4 bg-white border-t border-neutral-100 flex items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold font-display leading-tight text-neutral-900">
                {title}
              </h3>
              <p
                className="text-[11px] font-mono mt-0.5"
                style={{ color: mutedTextColor }}
              >
                {periodLabel}
              </p>
            </div>
            <span
              className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-amber-50 text-[#B45309] border border-amber-200/80 shrink-0"
            >
              {timelineItems.length} Stages
            </span>
          </div>
        </div>

        {/* Vertical Scroll-Scrubbed Progression Spine */}
        <div ref={trackRef} className="relative pl-9 space-y-4">
          {/* Background Static Track */}
          <div
            className="absolute left-[13px] top-3 bottom-3 w-[2px] rounded-full bg-neutral-200"
            aria-hidden="true"
          />

          {/* Scroll-Driven Active Golden Spine */}
          <div
            ref={progressLineRef}
            className="absolute left-[13px] top-3 bottom-3 w-[2px] rounded-full origin-top will-change-transform"
            style={{ backgroundColor: activeColor }}
            aria-hidden="true"
          />

          {timelineItems.map((item) => (
            <article
              key={item.id}
              className="mobile-stage-card relative rounded-2xl bg-[#FAFAF9] border border-neutral-200/90 p-4 shadow-2xs"
            >
              {/* Node Dot Aligned to Vertical Spine */}
              <div
                className="mobile-stage-dot absolute -left-[30px] top-5 w-3.5 h-3.5 rounded-full ring-4 ring-amber-100/90 shadow-2xs"
                style={{ backgroundColor: activeColor }}
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200/80 text-[10px] font-mono font-bold tracking-wider uppercase text-[#B45309]">
                  {item.year}
                </span>
              </div>

              <h4 className="text-lg font-extrabold font-display tracking-tight text-neutral-900 leading-snug">
                {item.month}
              </h4>

              <p
                className="mt-1.5 text-sm leading-relaxed font-subheading"
                style={{ color: mutedTextColor }}
              >
                {item.content}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
