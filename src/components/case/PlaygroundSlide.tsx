"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import s from "./lafayette-slide.module.css";
import p from "./playground-slide.module.css";

const STAGE_W = 1280;
const STAGE_H = 734;
const PANELS = 5;
const NEAR = 0.7;
const ABOVE = 540;
const BELOW = 540;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function GoogleAd({
  src,
  alt,
  left,
  top,
  rotate,
  z,
  tag,
  plain,
  ratio = 1200 / 628,
}: {
  src: string;
  alt: string;
  left: number;
  top: number;
  rotate: number;
  z: number;
  tag?: string;
  plain?: boolean;
  ratio?: number;
}) {
  return (
    <div className={p.ad} style={{ left, top, transform: `rotate(${rotate}deg)`, zIndex: z }}>
      <div className={p.adImg} style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt} fill sizes="480px" style={{ objectFit: "cover" }} />
        {plain ? null : tag ? (
          <div className={`${p.badge} ${p.tag}`}>{tag}</div>
        ) : (
          <>
            <div className={p.badge}>Ad</div>
            <div className={p.adIcons} aria-hidden="true">
              <div className={p.adIcon}>i</div>
              <div className={p.adIcon}>×</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function MetaPost({
  src,
  alt,
  sub,
  left,
  top,
  rotate,
  z,
}: {
  src: string;
  alt: string;
  sub: string;
  left: number;
  top: number;
  rotate: number;
  z: number;
}) {
  return (
    <div className={p.metaPost} style={{ left, top, transform: `rotate(${rotate}deg)`, zIndex: z }}>
      <div className={p.metaHead}>
        <div className={p.metaAvatar} />
        <div className={p.metaName}>
          playgroundtv
          <br />
          <span className={p.metaSub}>{sub}</span>
        </div>
      </div>
      <div className={p.metaImg}>
        <Image src={src} alt={alt} fill sizes="420px" style={{ objectFit: "cover" }} />
      </div>
      <div className={p.metaFoot} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="1.8">
          <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
        </svg>
        <svg style={{ marginLeft: 10 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="1.8">
          <path d="M5 18l-1 3 4-1.5A8 8 0 1 0 5 18z" />
        </svg>
        <svg style={{ marginLeft: 10 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="1.8">
          <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
        </svg>
      </div>
    </div>
  );
}

export default function PlaygroundSlide() {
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
    const d = clamp(i - te, -1, 1);
    const far = Math.max(0, Math.abs(i - te) - 1);
    const a = Math.abs(d);
    const ty = d < 0 ? d * ABOVE : d * BELOW;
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
        <div className={s.stage} style={{ transform: `scale(${scale})`, "--accent": "#571f90" } as CSSProperties}>
          <div className={`${s.abs} ${s.topline}`}>Playground TV - digital campaigns - 2021 to 2023</div>
          <h1 className={`${s.abs} ${s.title}`}>
            Cartoons that
            <br />
            sound like home
          </h1>
          <p className={`${s.abs} ${s.subtitle}`}>“Cartoons in your own language”</p>

          <p className={`${s.abs} ${s.body}`} style={{ top: 332 }}>
            A kids’ app with cartoons from around the world, selected by
            <br />
            language. The campaigns made that promise visible in every ad.
          </p>
          <p className={`${s.abs} ${s.body}`} style={{ top: 405 }}>
            My role: Art Director, 2021 to 2023. Art direction of the pieces
            <br />
            for Google Ads and Meta.
          </p>
          <p className={`${s.abs} ${s.body}`} style={{ top: 478 }}>
            Includes special-date pieces, launch ads and a Storyplai ad,
            <br />
            plus the App Store art and an internal trading cards campaign.
          </p>

          <div className={p.stats}>
            <div>Top 5 Kids Apps</div>
            <div>90% watch rate</div>
            <div>16,700+ views</div>
          </div>

          {/* Panel 1: Meta special dates */}
          <div className={s.panel} style={panelStyle(0)}>
            <div className={s.label} style={{ left: 735, top: 70 }}>
              Meta posts for special dates
            </div>
            <MetaPost
              src="/work/playground-campaigns/meta-valentines.jpg"
              alt="Meta post for Valentine’s Day: Let’s celebrate Valentine’s on Playground TV Global Cartoons"
              sub="Valentine’s Day"
              left={735}
              top={112}
              rotate={-2}
              z={1}
            />
            <MetaPost
              src="/work/playground-campaigns/meta-womens-history.jpg"
              alt="Meta post for Women’s History Month: join these adventurous girls on Playground TV Global Cartoons"
              sub="Women’s History Month"
              left={800}
              top={362}
              rotate={2}
              z={2}
            />
          </div>

          {/* Panel 2: Google Ads */}
          <div className={s.panel} style={panelStyle(1)}>
            <div className={s.label} style={{ left: 735, top: 86 }}>
              Google Ads display ads
            </div>
            <GoogleAd
              src="/work/playground-campaigns/google-ads-playground.jpg"
              alt="Google Ads display ad: Watch Bananas in Pyjamas, Molang and other cartoons in English and more languages, Playground TV"
              left={735}
              top={128}
              rotate={-2}
              z={1}
            />
            <GoogleAd
              src="/work/playground-campaigns/google-ads-storyplai.jpg"
              alt="Google Ads display ad for Storyplai: Create your story with AI, shown over a phone with the app library"
              left={790}
              top={410}
              rotate={2}
              z={2}
            />
          </div>

          {/* Panel 3: launch ads */}
          <div className={s.panel} style={panelStyle(2)}>
            <div className={s.label} style={{ left: 735, top: 86 }}>
              Launch ads: new features and LG Channels
            </div>
            <GoogleAd
              src="/work/playground-campaigns/launch-features.jpg"
              alt="Launch ad for new features: Playground TV, Cartoons for bilingual kids, shown on two phone screens"
              left={735}
              top={128}
              rotate={-2}
              z={1}
              tag="New features"
              ratio={1024 / 500}
            />
            <GoogleAd
              src="/work/playground-campaigns/launch-lg-channels.jpg"
              alt="Launch ad for LG Channels: Learn and have fun for hours now on LG Channels, with a grid of cartoons on a TV screen"
              left={790}
              top={410}
              rotate={2}
              z={2}
              tag="LG Channels"
              ratio={2212 / 1064}
            />
          </div>

          {/* Panel 4: App Store */}
          <div className={s.panel} style={panelStyle(3)}>
            <div className={s.label} style={{ left: 735, top: 70 }}>
              App Store, version 1.0 and 2.0
            </div>
            <GoogleAd
              src="/work/playground-campaigns/appstore-v1.jpg"
              alt="App Store art, version 1.0: app icon, home screen, store listing and screenshots for Playground TV"
              left={735}
              top={120}
              rotate={-2}
              z={1}
              plain
              ratio={1530 / 960}
            />
            <GoogleAd
              src="/work/playground-campaigns/appstore-v2.jpg"
              alt="App Store art, version 2.0: new app icon, home screen, store listing and screenshots for Playground TV"
              left={790}
              top={400}
              rotate={2}
              z={2}
              plain
              ratio={1530 / 960}
            />
          </div>

          {/* Panel 5: trading cards */}
          <div className={s.panel} style={panelStyle(4)}>
            <div className={s.label} style={{ left: 735, top: 190 }}>
              Internal campaign: trading cards
            </div>
            <GoogleAd
              src="/work/playground-campaigns/trading-cards.jpg"
              alt="Trading cards of Playground TV team members drawn as superheroes, including a card for Carlos Lara, Art Director"
              left={735}
              top={236}
              rotate={-2}
              z={1}
              plain
              ratio={1400 / 736}
            />
            <div className={s.label} style={{ left: 735, top: 540 }}>
              Each employee, a superhero.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
