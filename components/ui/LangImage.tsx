"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ZoomImage } from "@/components/ui/ZoomImage";

/**
 * A zoomable image that shows a Thai-localised variant when the page language is Thai.
 * The DOM translation engine only swaps text and attributes, not image sources, so this
 * tiny client wrapper picks the right asset by language. Falls back to the English source.
 */
export function LangImage({
  srcEn,
  srcTh,
  alt,
  width,
  height,
  className,
}: Readonly<{
  srcEn: string;
  srcTh?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}>) {
  const { lang } = useLanguage();
  const src = lang === "th" && srcTh ? srcTh : srcEn;
  return <ZoomImage src={src} alt={alt} width={width} height={height} className={className} />;
}
