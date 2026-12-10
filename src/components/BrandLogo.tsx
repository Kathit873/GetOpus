import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src="/images/getopus-logo.png"
        alt="GetOpus"
        width={671}
        height={180}
        priority
        className="h-8 w-auto object-contain drop-shadow-[0_0_18px_rgba(120,107,255,0.28)] sm:h-9"
      />
    </span>
  );
}
