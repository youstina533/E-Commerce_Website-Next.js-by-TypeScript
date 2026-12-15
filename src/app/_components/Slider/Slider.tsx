"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";

export interface HeroSlide {
  image: string;
  title: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export default function Slider({spaceBetween = 0, slidePreview = 1, slides,}: {spaceBetween?: number;slidePreview?: number; slides: HeroSlide[];}) {
  return (
    <Swiper
      className="hero-slider relative w-full"
      modules={[Navigation, Pagination]}
      spaceBetween={spaceBetween}
      slidesPerView={slidePreview}
      navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
      pagination={{ clickable: true }}
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={slide.image}>
          <div className="relative h-80 w-full sm:h-105 lg:h-125">
            {/* Image */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              sizes="100vw"
              className="object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />

            <div className="absolute inset-0 bg-linear-to-r from-green-500/90 to-green-600/70" />

            <div className="absolute inset-0 z-10 flex items-center px-16 sm:px-20">
              <div className="max-w-md text-white">
                <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
                  {slide.title}
                </h2>
                <p className="mt-4 text-lg sm:text-xl">{slide.text}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={slide.primaryHref}
                    className="rounded-lg bg-white px-6 py-3 font-semibold text-purple-600 transition hover:bg-slate-100"
                  >
                    {slide.primaryLabel}
                  </Link>
                  <Link
                    href={slide.secondaryHref}
                    className="rounded-lg border border-white/70 px-6 py-3 font-medium text-white transition hover:bg-white/10"
                  >
                    {slide.secondaryLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}

      <button
        slot="container-end"
        aria-label="Previous slide"
        className="hero-prev absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-600 shadow-md transition hover:bg-white disabled:opacity-40 md:left-4 md:h-14 md:w-14"
      >
        <FaChevronLeft />
      </button>
      <button
        slot="container-end"
        aria-label="Next slide"
        className="hero-next absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-600 shadow-md transition hover:bg-white disabled:opacity-40 md:right-4 md:h-14 md:w-14"
      >
        <FaChevronRight />
      </button>
    </Swiper>
  );
}