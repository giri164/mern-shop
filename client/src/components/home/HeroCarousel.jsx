import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { art } from "../../utils/catalog";

const SLIDES = [
  {
    kicker: "The Glow Edit",
    title: ["Serums, SPF &", "everyday glow"],
    text: "Dermatologist-tested skincare made for Indian weather. Extra 10% off with code WELCOME10.",
    cta: "Shop skincare",
    to: "/?category=Skincare",
    theme: "slide-amber",
    images: [art("vitamin-c-glow-serum"), art("10-niacinamide-face-serum"), art("spf-50-invisible-sunscreen")],
  },
  {
    kicker: "Lip Shades Week",
    title: ["Bold lips,", "every mood"],
    text: "Mattes, stains and glosses in shades picked for every skin tone.",
    cta: "Find your shade",
    to: "/?category=Makeup",
    theme: "slide-rose",
    images: [art("velvet-matte-lipstick"), art("glass-shine-lip-gloss"), art("liquid-matte-lip-duo")],
  },
  {
    kicker: "Signature Scents",
    title: ["Fragrances that", "linger longer"],
    text: "Oud, florals and fresh citrus, from pocket minis to statement parfums.",
    cta: "Explore fragrance",
    to: "/?category=Fragrance",
    theme: "slide-indigo",
    images: [art("midnight-oud-eau-de-parfum"), art("pink-pepper-eau-de-parfum"), art("rose-petal-eau-de-parfum")],
  },
  {
    kicker: "Gadget Fest",
    title: ["Sound, style", "& smart tech"],
    text: "Earbuds, headphones, smartwatches and phones with Cash on Delivery up to ₹10,000.",
    cta: "Shop gadgets",
    to: "/?category=Audio",
    theme: "slide-violet",
    images: [art("bassbeat-anc-max"), art("pulse-active-4-smartwatch"), art("echo-buds-pro-2")],
  },
  {
    kicker: "Groom Like a Pro",
    title: ["The men's", "grooming store"],
    text: "Trimmers, beard care and styling that keep up with your day.",
    cta: "Shop men's grooming",
    to: "/?category=Men's Grooming",
    theme: "slide-teal",
    images: [art("cordless-beard-trimmer-pro"), art("beard-growth-oil"), art("matte-hair-clay")],
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (dir) => setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="hero-carousel relative mt-5 overflow-hidden rounded-[28px]"
      aria-roledescription="carousel"
      aria-label="Featured offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `translateX(-${index * 100}%)` }}>
        {SLIDES.map((s, i) => (
          <div key={s.kicker} className={`hero-slide ${s.theme} relative grid min-w-full items-center gap-4 px-7 py-10 sm:px-12 md:grid-cols-[1.1fr_1fr] md:py-12`} aria-hidden={i !== index} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`}>
            <div className="relative z-10 max-w-lg">
              <span className="inline-flex rounded-full bg-white/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-secondary backdrop-blur">{s.kicker}</span>
              <h2 className="mt-4 text-4xl font-black leading-[1.02] tracking-tight text-secondary sm:text-5xl lg:text-6xl">
                {s.title[0]}<br /><span className="slide-accent">{s.title[1]}</span>
              </h2>
              <p className="mt-4 max-w-md text-sm text-secondary/75 sm:text-base">{s.text}</p>
              <Link to={s.to} tabIndex={i === index ? 0 : -1} className="btn-3d btn-3d-dark mt-7 px-6 py-3 text-sm">
                {s.cta} <ArrowRight size={17} />
              </Link>
            </div>
            <div className="hero-trio relative mx-auto h-56 w-full max-w-md sm:h-72" aria-hidden="true">
              <span className="hero-disc" />
              {s.images.map((src, k) => (
                <img key={src} src={src} alt="" className={`hero-trio-img hero-trio-${k}`} loading={i === 0 ? "eager" : "lazy"} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => go(-1)} aria-label="Previous offer" className="hero-arrow left-4"><ChevronLeft size={20} /></button>
      <button type="button" onClick={() => go(1)} aria-label="Next offer" className="hero-arrow right-4"><ChevronRight size={20} /></button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {SLIDES.map((s, i) => (
          <button key={s.kicker} type="button" onClick={() => setIndex(i)} aria-label={`Show ${s.kicker}`} aria-current={i === index} className={`h-2 rounded-full transition-all ${i === index ? "w-7 bg-secondary" : "w-2 bg-secondary/25"}`} />
        ))}
      </div>
    </section>
  );
}
