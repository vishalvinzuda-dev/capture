import React, { useEffect, useId, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  FileSpreadsheet,
} from 'lucide-react';
import { PRABHU_CASE_STUDY } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyProps {
  onOpenInquiry: (service?: string) => void;
}

/**
 * Generates smooth cubic-Bezier curve points for a thick viscous liquid wavefront
 * across normalized coordinates [0..1] (unit=1 for objectBoundingBox, unit=100 for viewBox).
 */
function buildLiquidWavePoints(p: number, scale: number) {
  const swell = Math.sin(p * Math.PI);
  const yBase = -0.14 + p * 1.28;

  const pts = [
    { x: 0.0, y: yBase + swell * (-0.045 + 0.025 * Math.sin(p * 6.5)) },
    { x: 0.18, y: yBase + swell * (0.085 + 0.022 * Math.cos(p * 5.2)) },
    { x: 0.38, y: yBase + swell * (-0.035 - 0.02 * Math.sin(p * 7.1)) },
    { x: 0.62, y: yBase + swell * (0.105 + 0.028 * Math.sin(p * 4.4)) },
    { x: 0.82, y: yBase + swell * (-0.025 + 0.02 * Math.cos(p * 6.0)) },
    { x: 1.0, y: yBase + swell * (0.045 - 0.015 * Math.sin(p * 5.0)) },
  ];

  return {
    swell,
    pts: pts.map((pt) => ({ x: pt.x * scale, y: pt.y * scale })),
  };
}

function pointsToSmoothSegment(pts: { x: number; y: number }[], reverse = false): string {
  const ordered = reverse ? [...pts].reverse() : pts;
  let d = '';
  for (let i = 0; i < ordered.length - 1; i++) {
    const p0 = ordered[i];
    const p1 = ordered[i + 1];
    const midX = (p0.x + p1.x) * 0.5;
    d += ` C ${midX.toFixed(4)} ${p0.y.toFixed(4)}, ${midX.toFixed(4)} ${p1.y.toFixed(4)}, ${p1.x.toFixed(4)} ${p1.y.toFixed(4)}`;
  }
  return d;
}

export const PrabhuGroupCaseStudy: React.FC<CaseStudyProps> = ({ onOpenInquiry }) => {
  const rawId = useId().replace(/:/g, '');
  const clipId = `liquid-wipe-${rawId}`;
  const gradBodyId = `liquid-body-${rawId}`;
  const gradRimId = `liquid-rim-${rawId}`;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const erpLayerRef = useRef<HTMLDivElement>(null);
  const clipPathRef = useRef<SVGPathElement>(null);
  const liquidShadowRef = useRef<SVGPathElement>(null);
  const liquidBodyRef = useRef<SVGPathElement>(null);
  const liquidHighlightRef = useRef<SVGPathElement>(null);
  const progressRef = useRef({ val: 0 });
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const [activePhase, setActivePhase] = useState<'legacy' | 'erp'>('legacy');

  const applyLiquidFrame = useCallback((p: number) => {
    const clamped = Math.max(0, Math.min(1, p));

    // 1. Update SVG objectBoundingBox clipPath for the Engineered ERP layer
    if (clipPathRef.current) {
      const { pts } = buildLiquidWavePoints(clamped, 1);
      const start = pts[0];
      const d = `M 0 0 L 1 0 L 1 ${pts[pts.length - 1].y.toFixed(4)} ${pointsToSmoothSegment(pts, true)} L 0 ${start.y.toFixed(4)} Z`;
      clipPathRef.current.setAttribute('d', d);
    }

    if (erpLayerRef.current) {
      if (clamped <= 0.002) {
        erpLayerRef.current.style.opacity = '0';
        erpLayerRef.current.style.pointerEvents = 'none';
        erpLayerRef.current.style.clipPath = `url(#${clipId})`;
      } else if (clamped >= 0.998) {
        erpLayerRef.current.style.opacity = '1';
        erpLayerRef.current.style.pointerEvents = 'auto';
        erpLayerRef.current.style.clipPath = 'none';
      } else {
        erpLayerRef.current.style.opacity = '1';
        erpLayerRef.current.style.pointerEvents = 'none';
        erpLayerRef.current.style.clipPath = `url(#${clipId})`;
      }
    }

    // 2. Update thick liquid wavefront SVG paths (0..100 viewBox)
    const { swell, pts: frontPts } = buildLiquidWavePoints(clamped, 100);
    const bandThickness = 11.5 * swell;
    const backPts = frontPts.map((pt, idx) => ({
      x: pt.x,
      // Subtle lagging ripples on the trailing edge so the liquid looks thick and viscous
      y: pt.y - bandThickness - swell * (1.8 * Math.sin(idx * 1.4 + clamped * 5)),
    }));
    const shadowPts = frontPts.map((pt) => ({
      x: pt.x,
      y: pt.y + 3.2 * swell,
    }));

    if (liquidBodyRef.current) {
      if (swell <= 0.01) {
        liquidBodyRef.current.setAttribute('d', '');
      } else {
        const d = `M ${backPts[0].x.toFixed(2)} ${backPts[0].y.toFixed(2)} ${pointsToSmoothSegment(backPts, false)} L ${frontPts[frontPts.length - 1].x.toFixed(2)} ${frontPts[frontPts.length - 1].y.toFixed(2)} ${pointsToSmoothSegment(frontPts, true)} Z`;
        liquidBodyRef.current.setAttribute('d', d);
      }
    }

    if (liquidShadowRef.current) {
      if (swell <= 0.01) {
        liquidShadowRef.current.setAttribute('d', '');
      } else {
        const d = `M ${frontPts[0].x.toFixed(2)} ${frontPts[0].y.toFixed(2)} ${pointsToSmoothSegment(frontPts, false)} L ${shadowPts[shadowPts.length - 1].x.toFixed(2)} ${shadowPts[shadowPts.length - 1].y.toFixed(2)} ${pointsToSmoothSegment(shadowPts, true)} Z`;
        liquidShadowRef.current.setAttribute('d', d);
      }
    }

    if (liquidHighlightRef.current) {
      if (swell <= 0.01) {
        liquidHighlightRef.current.setAttribute('d', '');
      } else {
        const d = `M ${frontPts[0].x.toFixed(2)} ${frontPts[0].y.toFixed(2)} ${pointsToSmoothSegment(frontPts, false)}`;
        liquidHighlightRef.current.setAttribute('d', d);
      }
    }
  }, [clipId]);

  const wipeTo = useCallback((target: 0 | 1) => {
    setActivePhase(target === 1 ? 'erp' : 'legacy');
    tweenRef.current?.kill();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    if (prefersReduced) {
      progressRef.current.val = target;
      applyLiquidFrame(target);
      return;
    }

    tweenRef.current = gsap.to(progressRef.current, {
      val: target,
      duration: target === 1 ? 1.25 : 0.95,
      ease: 'power2.inOut',
      onUpdate: () => {
        applyLiquidFrame(progressRef.current.val);
      },
    });
  }, [applyLiquidFrame]);

  useEffect(() => {
    applyLiquidFrame(0);

    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stage,
        start: 'top 50%',
        onEnter: () => wipeTo(1),
        onLeaveBack: () => wipeTo(0),
      });
    }, sectionRef);

    return () => {
      tweenRef.current?.kill();
      ctx.revert();
    };
  }, [applyLiquidFrame, wipeTo]);

  return (
    <section ref={sectionRef} id="case-study" className="relative py-16 sm:py-20 lg:py-24 bg-[#FAFAF9] overflow-hidden">
      {/* Background Architectural Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Badge & Titles */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight leading-tight font-display">
            FROM PROBLEM <br className="hidden sm:inline" />
            <span className="text-outline-dark">TO PLATFORM.</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg font-semibold text-neutral-700 font-display">
            {PRABHU_CASE_STUDY.subtitle}
          </p>

          <p className="mt-4 text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl mx-auto font-subheading">
            {PRABHU_CASE_STUDY.overview}
          </p>
        </div>

        {/* The SaaS Interface Showcase Container */}
        <div className="bg-white border border-neutral-200 rounded-3xl p-4 sm:p-7 lg:p-10 shadow-xl mb-8 sm:mb-12">
          
          {/* Top Metrics Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pb-6 sm:pb-8 mb-6 sm:mb-8 border-b border-neutral-200">
            {PRABHU_CASE_STUDY.results.map((res, i) => (
              <div key={i} className="p-3.5 sm:p-4 rounded-xl bg-neutral-50 border border-neutral-200/80">
                <div
                  className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#D97706] tracking-tight"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {res.metric}
                </div>
                <div className="text-xs font-bold text-neutral-900 mt-1 font-display">
                  {res.label}
                </div>
                <p className="text-[11px] text-neutral-500 mt-0.5 leading-snug">
                  {res.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Operational Transformation: Fluid Liquid Wipe Stage */}
          <div className="mb-10 sm:mb-12">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-neutral-900 font-display">
                  Operational Transformation Architecture
                </h3>
                <p className="text-xs text-neutral-500 font-subheading mt-0.5">
                  Watch disconnected legacy workflows convert into an engineered custom ERP as the surface crosses the middle line.
                </p>
              </div>

              {/* Manual Before / After State Switcher */}
              <div
                className="inline-flex items-center p-1 rounded-xl bg-neutral-100 border border-neutral-200/90 self-start sm:self-auto shrink-0"
                role="tablist"
                aria-label="Operational transformation state"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePhase === 'legacy'}
                  onClick={() => wipeTo(0)}
                  className={`px-3 py-1.5 min-h-[34px] rounded-lg text-[11px] font-mono font-semibold transition-all ${
                    activePhase === 'legacy'
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Legacy State
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePhase === 'erp'}
                  onClick={() => wipeTo(1)}
                  className={`px-3 py-1.5 min-h-[34px] rounded-lg text-[11px] font-mono font-semibold transition-all ${
                    activePhase === 'erp'
                      ? 'bg-[#F9BA1D] text-neutral-950 shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Engineered ERP
                </button>
              </div>
            </div>

            {/* Unified Fluid Liquid Wipe Transformation Card */}
            <div
              ref={stageRef}
              className="relative grid rounded-2xl overflow-hidden shadow-xl"
            >
              {/* Hidden SVG ClipPath Definition (objectBoundingBox for responsive scaling) */}
              <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
                <defs>
                  <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                    <path ref={clipPathRef} d="M 0 0 L 0 0 Z" />
                  </clipPath>
                </defs>
              </svg>

              {/* Base Layer: Legacy State (Before) */}
              <div className="col-start-1 row-start-1 p-5 sm:p-7 lg:p-9 rounded-2xl bg-neutral-900 text-white border border-neutral-800 flex flex-col justify-between relative">
                <div>
                  <div className="flex items-center space-x-2 text-rose-400 mb-4">
                    <FileSpreadsheet className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                      Legacy State · The Challenge
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white mb-2 font-display">
                    Disconnected Legacy Workflow
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-300 mb-6 leading-relaxed font-subheading max-w-3xl">
                    {PRABHU_CASE_STUDY.challenge}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
                    {PRABHU_CASE_STUDY.beforePoints.map((pt, i) => (
                      <div key={i} className="flex items-start p-3 rounded-xl bg-neutral-800/80 border border-neutral-700 text-xs text-neutral-300">
                        <span className="w-4 h-4 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-[10px] mr-3 mt-0.5 shrink-0">
                          ✕
                        </span>
                        <span className="leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-800 text-[11px] font-mono text-rose-400/80">
                  STATUS: Friction, latency & operational bottlenecks.
                </div>
              </div>

              {/* Overlay Layer: Engineered ERP (After) — Revealed by Thick Liquid Clip */}
              <div
                ref={erpLayerRef}
                style={{ opacity: 0, pointerEvents: 'none', clipPath: `url(#${clipId})` }}
                className="col-start-1 row-start-1 p-5 sm:p-7 lg:p-9 rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-900 to-amber-950/50 text-white border-2 border-[#F9BA1D]/60 flex flex-col justify-between relative z-10 will-change-[clip-path]"
              >
                <div>
                  <div className="flex items-center space-x-2 text-[#F9BA1D] mb-4">
                    <Zap className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                      Engineered ERP · The Solution
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white mb-2 font-display">
                    Tailored Central Architecture
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-200 mb-6 leading-relaxed font-subheading max-w-3xl">
                    {PRABHU_CASE_STUDY.solution}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
                    {PRABHU_CASE_STUDY.afterPoints.map((pt, i) => (
                      <div key={i} className="flex items-start p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs text-white">
                        <CheckCircle2 className="w-4 h-4 text-[#F9BA1D] mr-3 mt-0.5 shrink-0" />
                        <span className="font-medium leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono text-[#F9BA1D] font-semibold">
                  STATUS: Real-time accuracy, streamlined sync & scalability.
                </div>
              </div>

              {/* Viscous Thick-Liquid Wavefront Overlay */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full z-20"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={gradBodyId} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#92400E" stopOpacity="0" />
                    <stop offset="30%" stopColor="#B45309" stopOpacity="0.65" />
                    <stop offset="72%" stopColor="#F59E0B" stopOpacity="0.92" />
                    <stop offset="92%" stopColor="#F9BA1D" stopOpacity="1" />
                    <stop offset="100%" stopColor="#FDE047" stopOpacity="0.98" />
                  </linearGradient>
                  <linearGradient id={gradRimId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#FFFBEB" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#FCD34D" stopOpacity="0.85" />
                  </linearGradient>
                </defs>

                {/* Leading depth shadow cast onto the Legacy card ahead of the liquid */}
                <path
                  ref={liquidShadowRef}
                  fill="rgba(9, 9, 11, 0.55)"
                />

                {/* Thick molten amber-gold viscous band */}
                <path
                  ref={liquidBodyRef}
                  fill={`url(#${gradBodyId})`}
                />

                {/* Glossy specular meniscus highlight along the leading liquid crest */}
                <path
                  ref={liquidHighlightRef}
                  fill="none"
                  stroke={`url(#${gradRimId})`}
                  strokeWidth="0.9"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>

          {/* Interactive ERP System Architecture Modules */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Core Deployed Platform Modules:
              </h4>
              <span className="text-[11px] font-mono text-neutral-400">Custom Built Architecture</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PRABHU_CASE_STUDY.modules.map((mod, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/90 hover:border-amber-300 hover:bg-amber-50/30 transition-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-amber-100 text-[#B45309] flex items-center justify-center font-bold text-xs mb-2">
                    0{i + 1}
                  </div>
                  <h5 className="text-xs font-bold text-neutral-900 font-display mb-1">{mod.name}</h5>
                  <p className="text-[11px] text-neutral-600 leading-snug">{mod.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Case Study Contextual Conversion CTA */}
        <div className="p-6 sm:p-8 rounded-2xl bg-neutral-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6 shadow-xl">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#F9BA1D] text-xs font-mono mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tailored For Your Operations</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
              Want to solve a similar business or operational challenge?
            </h3>
            <p className="text-xs text-neutral-400 mt-1 max-w-xl">
              We design custom software platforms and ERPs that adapt to your exact workflow instead of forcing you to adapt to rigid off-the-shelf software.
            </p>
          </div>

          <button
            onClick={() => onOpenInquiry('Custom Software & ERP')}
            className="w-full sm:w-auto px-6 py-3.5 bg-[#F9BA1D] hover:bg-[#eab308] text-neutral-900 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md shrink-0"
          >
            <span>LET'S BUILD YOUR SOLUTION</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
