"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import s from "./lafayette-slide.module.css";

const STAGE_W = 1280;
const STAGE_H = 734;
const PANELS = 3;
const NEAR = 0.7;
const ABOVE = 385;
const BELOW = 430;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function Icons() {
  return (
    <div className={s.icons} aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="1.8">
        <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
      </svg>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="1.8">
        <path d="M5 18l-1 3 4-1.5A8 8 0 1 0 5 18z" />
      </svg>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="1.8">
        <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
      </svg>
    </div>
  );
}

function Dots({ delay }: { delay: number }) {
  return (
    <div className={s.dots} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={i === 0 ? `${s.dot} ${s.dot0}` : s.dot}
          style={{ animationDelay: `${delay + i * 4.4}s` }}
        />
      ))}
    </div>
  );
}

function Post({
  label,
  kind,
  left,
  top,
  rotate,
  delay,
  z,
}: {
  label: string;
  kind: "sa" | "sb";
  left: number;
  top: number;
  rotate: number;
  delay: number;
  z: number;
}) {
  const slides = ["p0", "p1", "p2", "p3", "p4", "p0"] as const;
  return (
    <div
      className={s.post}
      role="img"
      aria-label={label}
      style={{ left, top, transform: `rotate(${rotate}deg)`, zIndex: z }}
    >
      <div className={s.postHead}>
        <div className={s.avatar} />
        <div className={s.handle}>
          lafayette
          <br />
          <span className={s.sponsored}>Sponsored</span>
        </div>
      </div>
      <div className={s.media}>
        <div className={s.track} style={{ animationDelay: `${delay}s` }}>
          {slides.map((p, i) => (
            <div key={i} className={`${s.sl} ${s[kind]} ${s[p]}`} />
          ))}
        </div>
      </div>
      <div className={s.postFoot}>
        <div className={s.footRow}>
          <Icons />
          <Dots delay={delay} />
          <div style={{ width: 62 }} />
        </div>
        <div className={s.bar} style={{ width: "80%" }} />
        <div className={s.bar} style={{ width: "55%" }} />
      </div>
    </div>
  );
}

export default function LafayetteSlide() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scale, setScale] = useState(1);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / STAGE_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = STAGE_H * (el.clientWidth / STAGE_W);
      const stickyTop = Math.max(0, (window.innerHeight - h) / 2);
      const rect = el.getBoundingClientRect();
      const range = Math.max(1, rect.height - h);
      setT(clamp((stickyTop - rect.top) / range) * (PANELS - 1));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const smooth = (x: number) => {
    const k = clamp(x);
    return k * k * (3 - 2 * k);
  };
  const base = Math.floor(t);
  const te = base + smooth((t - base - 0.2) / 0.6);

  const panelStyle = (i: number): CSSProperties => {
    const p = clamp(i - te, -1, 1);
    const far = Math.max(0, Math.abs(i - te) - 1);
    const a = Math.abs(p);
    const ty = p < 0 ? p * ABOVE : p * BELOW;
    return {
      opacity: clamp((1 - 0.7 * a) * (1 - far)),
      transform: `translateY(${ty}px) scale(${1 - (1 - NEAR) * a})`,
      zIndex: Math.round(10 - a * 5),
      "--pe": a < 0.5 ? "auto" : "none",
    } as CSSProperties;
  };

  const h = STAGE_H * scale;

  return (
    <section
      ref={sectionRef}
      className={s.section}
      style={{ height: `calc(${h}px + ${(PANELS - 1) * 80}vh)` }}
    >
      <div
        className={s.sticky}
        style={{ height: h, top: `max(0px, calc((100vh - ${h}px) / 2))` }}
      >
        <div className={s.stage} style={{ transform: `scale(${scale})` }}>
          <div className={`${s.abs} ${s.topline}`}>Lafayette - digital campaign - 2024</div>
          <h1 className={`${s.abs} ${s.title}`}>
            Un legado que
            <br />
            tejemos juntos
          </h1>
          <p className={`${s.abs} ${s.subtitle}`}>“A legacy we weave together”</p>

          <p className={`${s.abs} ${s.body}`} style={{ top: 332 }}>
            A legacy that goes back more than 80 years, and that everyone
            <br />
            in the production chain keeps weaving, from the first supplier to
            <br />
            the final buyer.
          </p>
          <p className={`${s.abs} ${s.body}`} style={{ top: 427 }}>
            My role: concept, art direction of the campaign and creation of
            <br />
            the pieces for each platform.
          </p>
          <p className={`${s.abs} ${s.body}`} style={{ top: 498 }}>
            Ran as paid social on Meta across several Latin American
            <br />
            markets, and on Google Ads.
          </p>

          <div className={`${s.abs} ${s.stat}`} style={{ left: 256 }}>14 countries</div>
          <div className={`${s.abs} ${s.stat}`} style={{ left: 394 }}>9 months</div>
          <div className={`${s.abs} ${s.stat}`} style={{ left: 513 }}>5x+ ROI</div>

          {/* Panel 1: testimonial videos */}
          <div className={s.panel} style={panelStyle(0)}>
            <div className={`${s.label} ${s.labelC}`} style={{ left: 982, top: 169 }}>
              Testimonial videos from the people involved
            </div>
            <div className={`${s.photo} ${s.card}`} style={{ left: 705, top: 218, width: 162, height: 294 }}>
              <Image src="/work/lafayette-legado/testimonial-giovanny.jpg" alt="Testimonial video frame: Giovanny Acosta, Supply Chain Deputy Manager" fill sizes="200px" style={{ objectFit: "cover" }} />
            </div>
            <div className={`${s.photo} ${s.card}`} style={{ left: 881, top: 208, width: 181, height: 330, zIndex: 2 }}>
              <Image src="/work/lafayette-legado/testimonial-blanca.jpg" alt="Testimonial video frame: Blanca Ruth Duero, store manager" fill sizes="220px" style={{ objectFit: "cover" }} />
            </div>
            <div className={`${s.photo} ${s.card}`} style={{ left: 1076, top: 223, width: 162, height: 294 }}>
              <Image src="/work/lafayette-legado/process-lab.jpg" alt="Video frame: textile assurance laboratory with a microscope" fill sizes="200px" style={{ objectFit: "cover" }} />
            </div>
          </div>

          {/* Panel 2: Instagram carousels */}
          <div className={s.panel} style={panelStyle(1)}>
            <div className={s.label} style={{ left: 735, top: 142 }}>
              Instagram carousels
            </div>
            <Post
              label="Instagram carousel mockup on product quality: five slides that advance slowly"
              kind="sa"
              left={980}
              top={162}
              rotate={9}
              delay={2.2}
              z={1}
            />
            <Post
              label="Instagram carousel mockup on how Lafayette overcame the supply crisis from 2020 to 2023: five slides that advance slowly"
              kind="sb"
              left={737}
              top={218}
              rotate={-8}
              delay={0}
              z={2}
            />
          </div>

          {/* Panel 3: process video */}
          <div className={s.panel} style={panelStyle(2)}>
            <div className={`${s.label} ${s.labelC}`} style={{ left: 982, top: 165 }}>
              Process videos for Meta and YouTube
            </div>
            <a
              className={`${s.photo} ${s.video}`}
              style={{ transform: "rotate(-2deg)" }}
              href="https://www.youtube.com/watch?v=d4xv4kJzzYo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch the campaign video on YouTube"
            >
              <Image src="/work/lafayette-legado/video-horizontal.jpg" alt="Video frame: two Lafayette team members at a textile machine, with the subtitle Somos los ojos del cliente en la empresa" fill sizes="500px" style={{ objectFit: "cover" }} />
              <div className={s.play} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#262626">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </a>
            <a
              className={s.watch}
              href="https://www.youtube.com/watch?v=d4xv4kJzzYo"
              target="_blank"
              rel="noopener noreferrer"
            >
              Click to watch the video
            </a>
          </div>

          <Image
            className={`${s.abs} ${s.sticker}`}
            style={{ zIndex: 10 }}
            src="/work/lafayette-legado/sticker-campaign.webp"
            width={757}
            height={600}
            alt="Campaign sticker: three Lafayette team members with a blue fabric ribbon and the text Un legado que tejemos juntos"
            priority
          />
        </div>
      </div>
    </section>
  );
}
