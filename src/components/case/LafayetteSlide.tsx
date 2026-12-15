"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./lafayette-slide.module.css";

const STAGE_W = 1280;
const STAGE_H = 800;

function Icons() {
  return (
    <div className={s.icons} aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="1.8">
        <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
      </svg>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="1.8">
        <path d="M5 18l-1 3 4-1.5A8 8 0 1 0 5 18z" />
      </svg>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="1.8">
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
          style={{ animationDelay: `${delay + i * 3.6}s` }}
        />
      ))}
    </div>
  );
}

function Post({
  label,
  kind,
  left,
  rotate,
  delay,
}: {
  label: string;
  kind: "sa" | "sb";
  left: number;
  rotate: number;
  delay: number;
}) {
  const slides = ["p0", "p1", "p2", "p3", "p4", "p0"] as const;
  return (
    <div
      className={s.post}
      role="img"
      aria-label={label}
      style={{ left, top: 127, transform: `rotate(${rotate}deg)` }}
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
        <Icons />
        <Dots delay={delay} />
        <div style={{ width: 62 }} />
      </div>
    </div>
  );
}

export default function LafayetteSlide() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / STAGE_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ width: "100%", height: STAGE_H * scale, overflow: "hidden" }}>
      <div className={s.stage} style={{ transform: `scale(${scale})` }}>
        <div className={s.topline}>Lafayette - digital campaign - 2024</div>

        <div className={s.text}>
          <h1 className={s.title}>Un legado que tejemos juntos</h1>
          <p className={s.subtitle}>A legacy we weave together</p>
          <p className={`${s.body} ${s.muted}`} style={{ marginTop: 8 }}>
            A legacy that goes back more than 80 years, and that everyone in the production chain keeps weaving,
            from the first supplier to the final buyer.
          </p>
          <p className={s.body}>
            My role: concept, art direction of the campaign and creation of the pieces for each platform.
          </p>
          <p className={`${s.body} ${s.muted}`}>
            Ran as paid social on Meta across several Latin American markets, and on Google Ads.
          </p>
          <div className={s.stats}>
            <div>
              <div className={s.num}>14</div>
              <div className={s.lbl}>countries</div>
            </div>
            <div>
              <div className={s.num}>9</div>
              <div className={s.lbl}>months</div>
            </div>
            <div>
              <div className={s.num}>5x+</div>
              <div className={s.lbl}>purchases recovered vs. investment</div>
            </div>
          </div>
        </div>

        <Post
          label="Instagram carousel mockup on product quality: five slides that advance every three seconds"
          kind="sa"
          left={615}
          rotate={-15}
          delay={0}
        />
        <Post
          label="Instagram carousel mockup on how Lafayette overcame the supply crisis from 2020 to 2023: five slides that advance every three seconds"
          kind="sb"
          left={965}
          rotate={15}
          delay={1.8}
        />

        <div className={s.caption}>Instagram carousel mockups, 5 slides each, paid on Meta</div>

        <div className={s.slot}>Video frame at 0:39</div>
        <a className={s.link} href="https://www.youtube.com/watch?v=d4xv4kJzzYo" target="_blank" rel="noopener noreferrer">
          Watch the campaign video on YouTube
        </a>

        <Image
          className={s.sticker}
          src="/work/lafayette-legado/sticker-campaign.webp"
          width={757}
          height={600}
          alt="Campaign sticker: three Lafayette team members with a blue fabric ribbon and the text Un legado que tejemos juntos"
          priority
        />

        <div className={s.footLeft}>Carlos Lara</div>
        <div className={s.footNum}>1</div>
      </div>
    </div>
  );
}
