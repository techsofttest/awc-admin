"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { applyImageFallback, getImageWithFallback } from "@/lib/api";

type ProductImageGalleryProps = {
  images: string[];
  fallbackImage?: string;
  productName: string;
  fullName: string;
};

export default function ProductImageGallery({
  images,
  fallbackImage,
  productName,
  fullName,
}: ProductImageGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const thumbStripRef = useRef<HTMLDivElement>(null);

  const handlePrevImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const scrollThumbs = (direction: "left" | "right") => {
    if (!thumbStripRef.current) return;
    thumbStripRef.current.scrollBy({
      left: direction === "left" ? -160 : 160,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-w-0 rounded-sm bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
      <div
        className="group relative flex aspect-[4/3] cursor-zoom-in items-center justify-center overflow-hidden rounded-xs bg-[#EAE8E2]"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        {(() => {
          const { src, fallbackSrc } = getImageWithFallback(images[activeImageIndex], fallbackImage);
          return src ? (
            <img
              src={src}
              alt={fullName}
              onError={(e) => applyImageFallback(e, fallbackSrc)}
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              }}
              className={`h-full w-full object-cover transition-transform duration-200 ease-out ${isZoomed ? "scale-[1.75]" : "scale-100"
                }`}
            />
          ) : null;
        })()}

        {/* Carousel Controllers (No Indicators) */}
        <button
          type="button"
          onClick={handlePrevImage}
          aria-label="Previous image"
          className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#25282A] shadow-sm transition-all hover:bg-[#E46A2A] hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleNextImage}
          aria-label="Next image"
          className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#25282A] shadow-sm transition-all hover:bg-[#E46A2A] hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Horizontally Scrollable & Controllable Thumbnail Strip */}
      <div className="mt-4 flex items-center gap-2 border-t border-[#E5E1D8]/60 pt-4">
        <button
          type="button"
          onClick={() => scrollThumbs("left")}
          aria-label="Scroll thumbnails left"
          className="flex h-8 w-7 shrink-0 items-center justify-center rounded-xs border border-[#E5E1D8] bg-white text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A]"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <div
          ref={thumbStripRef}
          className="flex flex-1 items-center gap-2.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((rawSrc, idx) => {
            const { src: thumbSrc, fallbackSrc: thumbFallback } = getImageWithFallback(rawSrc, fallbackImage);
            return (
              <button
                key={`${rawSrc}-${idx}`}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                className={`h-14 w-14 shrink-0 overflow-hidden rounded-xs border-2 bg-white p-0.5 transition-colors ${activeImageIndex === idx
                  ? "border-[#E46A2A]"
                  : "border-[#E5E1D8] hover:border-[#747773]"
                  }`}
              >
                {thumbSrc && (
                  <img
                    src={thumbSrc}
                    alt={`${productName} ${idx + 1}`}
                    onError={(e) => applyImageFallback(e, thumbFallback)}
                    className="h-full w-full object-cover"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollThumbs("right")}
          aria-label="Scroll thumbnails right"
          className="flex h-8 w-7 shrink-0 items-center justify-center rounded-xs border border-[#E5E1D8] bg-white text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A]"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
