"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { API_BASE, resolveMediaUrl } from "@/lib/api";

interface BannerSlide {
  id: number;
  title: string | null;
  subtitle: string | null;
  cta_text: string | null;
  cta_link: string | null;
  media_type: "image" | "video";
  media_path: string;
  poster_path: string | null;
}

const DEFAULT_SLIDE: BannerSlide = {
  id: 0,
  title: null,
  subtitle: null,
  cta_text: null,
  cta_link: null,
  media_type: "video",
  media_path: "/home-hero/b3.mp4",
  poster_path: "/home-hero/mock.jpg",
};

export default function HeroSection() {
  const [slides, setSlides] = useState<BannerSlide[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE}/api/v1/banners`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!active || !payload?.data || !Array.isArray(payload.data)) return;
        if (payload.data.length > 0) {
          setSlides(payload.data);
          setCurrentIndex(0);
        }
      })
      .catch(() => {
        // Keep default fallback hero when backend is unavailable
      });

    return () => {
      active = false;
    };
  }, []);

  const activeSlides = slides.length > 0 ? slides : [DEFAULT_SLIDE];
  const isSlideshow = activeSlides.length > 1;
  const activeSlide = activeSlides[currentIndex] ?? activeSlides[0];

  useEffect(() => {
    if (!isSlideshow) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isSlideshow, activeSlides.length]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
  };

  const headline = activeSlide.title?.trim();
  const ctaText = activeSlide.cta_text?.trim() || "Explore products";
  const ctaLink = activeSlide.cta_link?.trim() || "#products";

  return (
    <section className="relative flex min-h-[100vh] items-end overflow-hidden bg-[#25282A] text-white">
      {activeSlides.map((slide, idx) => {
        const isVisible = idx === currentIndex;
        const src = resolveMediaUrl(slide.media_path);
        const poster = resolveMediaUrl(slide.poster_path);

        return (
          <div
            key={`${slide.id}-${idx}`}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isVisible ? "opacity-100 z-0" : "opacity-0 pointer-events-none z-0"
              }`}
          >
            {slide.media_type === "video" ? (
              <video
                key={src}
                autoPlay
                muted
                loop
                playsInline
                poster={poster}
                className="h-full w-full object-cover"
              >
                <source src={src} />
              </video>
            ) : (
              <img
                src={src}
                alt={slide.title || "AWC Hero Banner"}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        );
      })}

      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/55 via-black/25 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-16 lg:px-10 lg:pb-20">
        <div className="max-w-5xl">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-5xl leading-[0.98] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            {headline ? (
              headline
            ) : (
              <>
                Products Engineered to <br />
                lift and move safely.
              </>
            )}
          </h1>

          {activeSlide.subtitle && (
            <p className="mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
              {activeSlide.subtitle}
            </p>
          )}

          <div className="mt-9">
            <Button
              href={ctaLink}
              variant="primary"
              color="orange"
              size="lg"
              icon={<ArrowRight className="h-4 w-4" />}
              iconPosition="right"
            >
              {ctaText}
            </Button>
          </div>
        </div>
      </div>

      {isSlideshow && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous banner slide"
            className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white/90 backdrop-blur-sm transition hover:bg-[#E46A2A] hover:text-white lg:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next banner slide"
            className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white/90 backdrop-blur-sm transition hover:bg-[#E46A2A] hover:text-white lg:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-8 right-6 z-20 flex items-center gap-2 lg:bottom-10 lg:right-10">
            {activeSlides.map((slide, idx) => (
              <button
                key={`dot-${slide.id}-${idx}`}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${idx === currentIndex
                  ? "w-7 bg-[#E46A2A]"
                  : "w-2.5 bg-white/50 hover:bg-white/80"
                  }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
