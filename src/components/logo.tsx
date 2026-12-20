import Image from "next/image";

import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/assets";

export function LogoMark({
  className,
  size = 44,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      src={assetUrl("/images/adaa-mark.png")}
      alt="ADAA Healthcare Co. logo"
      width={size}
      height={size}
      priority
      className={cn(
        "object-contain drop-shadow-sm transition-transform group-hover:scale-105",
        className,
      )}
    />
  );
}

export function LogoFull({ className }: { className?: string }) {
  return (
    <Image
      src={assetUrl("/images/adaa-logo.png")}
      alt="ADAA Healthcare Co."
      width={180}
      height={173}
      className={cn("h-auto w-auto object-contain", className)}
    />
  );
}
