"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const VIDEO_EXTENSIONS = [".mp4", ".webm", ".ogg", ".mov"];

const isVideoSource = (src) => {
  if (!src) return false;
  const lower = src.split("?")[0].toLowerCase();
  return VIDEO_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

const HeroMedia = ({
  src,
  alt = "",
  poster,
  priority = true,
  className = "",
}) => {
  const videoRef = useRef(null);
  const isVideo = isVideoSource(src);

  useEffect(() => {
    if (!isVideo || !videoRef.current) return;

    const video = videoRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const playVideo = () => {
      video.play().catch(() => {});
    };

    playVideo();
    video.addEventListener("loadeddata", playVideo);

    return () => {
      video.removeEventListener("loadeddata", playVideo);
    };
  }, [isVideo, src]);

  const mediaClassName =
    "absolute inset-0 h-full w-full object-cover object-center";

  if (isVideo) {
    return (
      <video
        ref={videoRef}
        className={`${mediaClassName} ${className}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        aria-hidden
      >
        <source src={src} />
      </video>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="100vw"
      className={`${mediaClassName} ${className}`}
    />
  );
};

export default HeroMedia;
