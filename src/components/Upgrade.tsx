import {
  Award,
  BadgeCheck,
  Check,
  Droplets,
  Flag,
  Leaf,
  ShieldCheck,
  Star,
  Truck,
  CreditCard,
  Moon,
  Layers3,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { config, type Lang } from "../config";
import { dict, fill } from "../i18n";
import { promises, proof } from "../promises";
import { Picture } from "./Picture";
import { hasImage } from "../images";

/**
 * Sections from the competitor review. Every promise comes from src/promises.ts and disappears when switched off.
 * No section adds images or scripts above the fold; the only script is the sticky bar's IntersectionObserver.
 */

const isPreview = import.meta.env.VITE_PREVIEW === "1";

/** Facts and switched-on promises for the trust bar, in order of weight. */
function trustItems(lang: Lang) {
  const t = dict[lang].upgrade.trust;
  const p = config.product;
  const items: { icon: typeof Check; text: string }[] = [];
  if (promises.trialNights !== false)
    items.push({
      icon: Moon,
      text: fill(t.trial, { n: promises.trialNights }),
    });
  if (promises.foamWarrantyYears !== false)
    items.push({
      icon: ShieldCheck,
      text: fill(t.warranty, { n: promises.foamWarrantyYears }),
    });
  if (promises.freeShipping) items.push({ icon: Truck, text: t.shipping });
  if (promises.klarna) items.push({ icon: CreditCard, text: t.klarna });
  if (promises.washTemp !== false)
    items.push({
      icon: Droplets,
      text: fill(t.wash, { n: promises.washTemp }),
    });
  items.push({ icon: Layers3, text: t.sizes });
  items.push({
    icon: Award,
    text: fill(t.early, {
      count: p.earlyBird.count,
      percent: p.earlyBird.discountPercent,
    }),
  });
  return items.slice(0, 4);
}

/**
 * Thin bar right under the header. On phones it scrolls sideways (no auto-rotation, so nothing moves on its own):
 * the right edge fades out to show there is more, and while the list overflows it can be focused and scrolled
 * with the keyboard.
 */
export function TrustBar({ lang }: { lang: Lang }) {
  const t = dict[lang].upgrade;
  const list = useRef<HTMLUListElement>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const el = list.current;
    if (!el || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(() =>
      setScrollable(el.scrollWidth > el.clientWidth + 1),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <section
      aria-label={t.trustLabel}
      className="border-b border-line bg-white"
    >
      <ul
        ref={list}
        tabIndex={scrollable ? 0 : undefined}
        className={`${scrollable ? "trust-fade " : ""}container-page flex snap-x gap-6 overflow-x-auto py-2.5 pr-12 text-sm font-semibold whitespace-nowrap [scrollbar-width:none] md:justify-between md:pr-8`}
      >
        {trustItems(lang).map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex shrink-0 snap-start items-center gap-2"
          >
            <Icon className="h-4 w-4 text-plum" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Stars (only with reviews) and three checkmarks under the hero title. */
export function HeroProof({ lang }: { lang: Lang }) {
  const t = dict[lang].upgrade;
  return (
    <div className="md:mb-6">
      {proof.reviewCount > 0 && (
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <span className="flex text-plum" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < Math.round(proof.rating) ? "fill-current" : ""}`}
              />
            ))}
          </span>
          {fill(t.rating, {
            rating: proof.rating.toFixed(1),
            count: proof.reviewCount,
          })}
        </p>
      )}
      <ul className="space-y-1.5">
        {t.heroChecks.map((c) => (
          <li key={c} className="flex items-start gap-2">
            <Check
              className="mt-0.5 h-5 w-5 shrink-0 text-plum"
              aria-hidden="true"
            />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Layer list with thicknesses and densities, under the scroll animation. */
export function InsideSpecs({ lang }: { lang: Lang }) {
  const t = dict[lang].upgrade.inside;
  const temp = promises.washTemp || config.product.washTemp;
  return (
    <div className="mt-4 rounded-3xl border border-line bg-white p-5 sm:p-8">
      <h3 className="mb-1 text-2xl font-semibold">{t.title}</h3>
      <p className="mb-5 text-sm text-muted">{t.lead}</p>
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {t.layers.map((l) => (
          <div key={l.name} className="border-t border-line pt-3">
            <dt className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-semibold">{l.name}</span>
              <span className="font-display text-lg font-semibold text-plum">
                {fill(l.spec, { temp })}
              </span>
            </dt>
            <dd className="text-sm text-muted">{l.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function WarrantySection({ lang }: { lang: Lang }) {
  if (promises.foamWarrantyYears === false) return null;
  const t = dict[lang].upgrade.warranty;
  const n = promises.foamWarrantyYears;
  return (
    <section
      aria-labelledby="garancija"
      className="on-plum bg-plum py-14 text-white"
    >
      <div className="container-page flex flex-col gap-6 md:flex-row md:items-center">
        <p
          className="font-display text-8xl leading-none font-semibold text-butter"
          aria-hidden="true"
        >
          {n}
        </p>
        <div>
          <h2 id="garancija" className="mb-2 text-3xl font-semibold text-white">
            {fill(t.title, { n })}
          </h2>
          <p className="max-w-2xl text-lg text-plum-soft">
            {fill(t.text, { n })}
          </p>
        </div>
      </div>
    </section>
  );
}

export function WashSection({ lang }: { lang: Lang }) {
  if (promises.washTemp === false) return null;
  const t = dict[lang].upgrade.wash;
  const temp = promises.washTemp;
  return (
    <section aria-labelledby="pranje" className="bg-white py-14">
      <div className="container-page grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 id="pranje" className="mb-3 text-3xl font-semibold">
            {fill(t.title, { temp })}
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            {fill(t.text, { temp })}
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl border border-line bg-ivory p-6">
            <dt className="mb-2 text-sm text-muted">{t.others}</dt>
            <dd className="font-display text-3xl font-semibold whitespace-nowrap text-muted sm:text-4xl">
              {t.othersValue}
            </dd>
          </div>
          <div className="rounded-3xl bg-plum p-6 text-white">
            <dt className="mb-2 text-sm text-plum-soft">{t.ours}</dt>
            <dd className="font-display text-3xl font-semibold whitespace-nowrap sm:text-4xl">
              {temp} °C
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/** Gallery placeholders: shown only in a preview build, so the public page never shows empty frames. */
export function GallerySection({ lang }: { lang: Lang }) {
  if (!isPreview) return null;
  const t = dict[lang].upgrade.gallery;
  return (
    <section aria-labelledby="galerija" className="py-14">
      <div className="container-page">
        <h2 id="galerija" className="mb-2 text-3xl font-semibold">
          {t.title}
        </h2>
        <p className="mb-6 text-sm text-muted">{t.note}</p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {t.items.map((item, i) => (
            <li key={item}>
              <Picture
                name={`gallery-${String(i + 1).padStart(2, "0")}`}
                alt={item}
                placeholder={item}
                aspect="aspect-square"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function StorySection({ lang }: { lang: Lang }) {
  const t = dict[lang].upgrade.story;
  return (
    <section aria-labelledby="zgodba" className="py-14">
      <div
        className={`container-page grid gap-8 md:items-center ${isPreview || hasImage("images/story-living-room.webp") ? "md:grid-cols-2" : "max-w-3xl"}`}
      >
        <Picture
          name="story-living-room"
          alt={t.imageAlt}
          placeholder={t.placeholder}
          sizes="(min-width: 768px) 480px, 100vw"
        />
        <div>
          <h2 id="zgodba" className="mb-3 text-3xl font-semibold">
            {t.title}
          </h2>
          <p className="text-lg leading-relaxed text-muted">{t.text}</p>
        </div>
      </div>
    </section>
  );
}

/** OEKO-TEX, Made in Europe and media mentions; the whole strip is hidden while none is switched on. */
export function BadgesStrip({ lang }: { lang: Lang }) {
  const t = dict[lang].upgrade.badges;
  const badges = [
    promises.oekoTex && { icon: Leaf, text: t.oekoTex },
    promises.madeInEurope && { icon: Flag, text: t.madeInEurope },
  ].filter(Boolean) as { icon: typeof Leaf; text: string }[];
  if (!badges.length && !proof.mediaMentions.length) return null;
  return (
    <section
      aria-label={t.title}
      className="border-y border-line bg-white py-6"
    >
      <div className="container-page flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-semibold">
        {badges.map(({ icon: Icon, text }) => (
          <span key={text} className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-plum" aria-hidden="true" />
            {text}
          </span>
        ))}
        {proof.mediaMentions.length > 0 && (
          <span className="flex flex-wrap items-center gap-x-4 text-muted">
            <BadgeCheck className="h-5 w-5" aria-hidden="true" />
            {t.media}:
            {proof.mediaMentions.map((m) => (
              <a
                key={m.url}
                href={m.url}
                className="text-plum underline underline-offset-2"
                rel="noopener"
              >
                {m.name}
              </a>
            ))}
          </span>
        )}
      </div>
    </section>
  );
}

/** Customer reviews with photos, ready for an import (Judge.me export or similar). Hidden while there are none. */
export function ReviewsSection({ lang }: { lang: Lang }) {
  if (!proof.reviews.length) return null;
  const t = dict[lang].upgrade.reviews;
  return (
    <section aria-labelledby="mnenja" className="bg-white py-14">
      <div className="container-page">
        <h2 id="mnenja" className="mb-8 text-3xl font-semibold">
          {t.title}
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {proof.reviews.map((r) => (
            <li
              key={r.name + r.text}
              className="rounded-3xl border border-line bg-ivory p-6"
            >
              {r.photo && (
                <img
                  src={r.photo}
                  alt=""
                  loading="lazy"
                  className="mb-4 aspect-[4/3] w-full rounded-2xl object-cover"
                />
              )}
              <p className="mb-3 leading-relaxed">{r.text}</p>
              <p className="text-sm font-semibold">
                {r.name}, {r.dog}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Sticky call to action on phones: hidden while any section in hideOn is on screen (hero, quiz, sign-up form)
 * and while the cookie banner is open (html.dj-consent-open, see index.css).
 */
export function StickyCta({ lang, hideOn }: { lang: Lang; hideOn: string[] }) {
  const t = dict[lang].upgrade.sticky;
  const p = config.product;
  const [show, setShow] = useState(false);
  const key = hideOn.join(",");
  useEffect(() => {
    const els = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const visible = new Set<Element>(els.slice(0, 1));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShow(visible.size === 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return (
    <div
      className={`sticky-cta fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "pointer-events-none translate-y-full"}`}
      aria-hidden={show ? undefined : true}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm leading-tight font-semibold">
          {fill(t.text, {
            count: p.earlyBird.count,
            percent: p.earlyBird.discountPercent,
          })}
        </p>
        <a
          href="#prijava"
          className="btn-primary shrink-0 px-5"
          tabIndex={show ? undefined : -1}
        >
          {t.cta}
        </a>
      </div>
    </div>
  );
}
