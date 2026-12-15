"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import s from "./lafayette-slide.module.css";

const STAGE_W = 1280;
const STAGE_H = 720;
const PANELS = 3;
const RISE = 140;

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

  const panelStyle = (i: number): CSSProperties => {
    const enter = i === 0 ? 1 : clamp(t - (i - 1));
    const exit = clamp(t - i);
    return {
      opacity: enter * (1 - exit),
      transform: `translateY(${(1 - enter) * RISE - exit * RISE}px)`,
      zIndex: i + 1,
    };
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

          <p className={`${s.abs} ${s.body}`} style={{ top: 380 }}>
            A legacy that goes back more than 80 years, and that everyone
            <br />
            in the production chain keeps weaving, from the first supplier to
            <br />
            the final buyer.
          </p>
          <p className={`${s.abs} ${s.body}`} style={{ top: 478 }}>
            My role: concept, art direction of the campaign and creation of
            <br />
            the pieces for each platform.
          </p>
          <p className={`${s.abs} ${s.body}`} style={{ top: 551 }}>
            Ran as paid social on Meta across several Latin American
            <br />
            markets, and on Google Ads.
          </p>

          <div className={`${s.abs} ${s.stat}`} style={{ left: 96 }}>14 countries</div>
          <div className={`${s.abs} ${s.stat}`} style={{ left: 237 }}>9 months</div>
          <div className={`${s.abs} ${s.stat}`} style={{ left: 361 }}>5x+ ROI</div>

          {/* Panel 1: testimonial videos */}
          <div className={s.panel} style={panelStyle(0)}>
            <div className={s.label} style={{ left: 718, top: 134 }}>
              Testimonial videos with the people involved in the process
            </div>
            <div className={`${s.photo} ${s.card}`} style={{ left: 705, top: 196, width: 162, height: 294 }}>
              <Image src="/work/lafayette-legado/testimonial-giovanny.jpg" alt="Testimonial video frame: Giovanny Acosta, Supply Chain Deputy Manager" fill sizes="200px" style={{ objectFit: "cover" }} />
            </div>
            <div className={`${s.photo} ${s.card}`} style={{ left: 881, top: 186, width: 181, height: 330, zIndex: 2 }}>
              <Image src="/work/lafayette-legado/testimonial-blanca.jpg" alt="Testimonial video frame: Blanca Ruth Duero, store manager" fill sizes="220px" style={{ objectFit: "cover" }} />
            </div>
            <div className={`${s.photo} ${s.card}`} style={{ left: 1076, top: 201, width: 162, height: 294 }}>
              <Image src="/work/lafayette-legado/process-machine.jpg" alt="Video frame: two Lafayette team members checking a textile machine" fill sizes="200px" style={{ objectFit: "cover" }} />
            </div>
          </div>

          {/* Panel 2: process video */}
          <div className={s.panel} style={panelStyle(1)}>
            <div className={s.label} style={{ left: 719, top: 156 }}>
              Process videos for Meta and YouTube
            </div>
            <a
              className={`${s.photo} ${s.video}`}
              href="https://www.youtube.com/watch?v=d4xv4kJzzYo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch the campaign video on YouTube"
            >
              <div className={`${s.fade} ${s.fadeA}`}>
                <Image src="/work/lafayette-legado/process-innovation.jpg" alt="Video frame: innovation workshop with a whiteboard" fill sizes="500px" style={{ objectFit: "cover", objectPosition: "50% 22%" }} />
              </div>
              <div className={`${s.fade} ${s.fadeB}`}>
                <Image src="/work/lafayette-legado/process-lab.jpg" alt="Video frame: textile assurance laboratory with a microscope" fill sizes="500px" style={{ objectFit: "cover", objectPosition: "50% 38%" }} />
              </div>
            </a>
          </div>

          {/* Panel 3: Instagram carousels */}
          <div className={s.panel} style={panelStyle(2)}>
            <div className={s.label} style={{ left: 829, top: 104 }}>
              Instagram carousels
            </div>
            <Post
              label="Instagram carousel mockup on product quality: five slides that advance slowly"
              kind="sa"
              left={963}
              top={166}
              rotate={9}
              delay={2.2}
              z={1}
            />
            <Post
              label="Instagram carousel mockup on how Lafayette overcame the supply crisis from 2020 to 2023: five slides that advance slowly"
              kind="sb"
              left={722}
              top={222}
              rotate={-8}
              delay={0}
              z={2}
            />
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
