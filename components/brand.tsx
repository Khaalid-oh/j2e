import Image from "next/image";
import Link from "next/link";

export function JourneyLogo() {
  return (
    <Link
      href="/"
      aria-label="Journey to Excellence — Home"
      className="inline-flex size-14 shrink-0 md:size-16"
    >
      <Image
        src="/images/j2e/journey-motif.svg"
        alt="Journey to Excellence"
        width={64}
        height={64}
        unoptimized
        className="size-full"
      />
    </Link>
  );
}

export function DistrictLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/j2e/aesd-logo.png"
      alt="Anglophone East School District logo"
      width={1289}
      height={1220}
      quality={90}
      sizes="(max-width: 767px) 112px, (max-width: 899px) 180px, (max-width: 1499px) 20vw, 300px"
      className={`h-auto shrink-0 ${className}`}
    />
  );
}

export function JourneyMotif({
  size = 120,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/images/j2e/journey-motif.svg"
        alt=""
        width={240}
        height={240}
        unoptimized
        style={{
          transform: `scale(${size / 240})`,
          transformOrigin: "top left",
          maxWidth: "none",
        }}
      />
    </div>
  );
}

type IconName =
  "arrow-up-right" | "arrow-right" | "minus" | "plus" | "play" | "menu" | "x";
export function Icon({
  name = "arrow-up-right",
  tone = "ink",
  className = "",
}: {
  name?: IconName;
  tone?: "ink" | "paper";
  className?: string;
}) {
  return (
    <Image
      src={`/images/j2e/${name}-${tone}.svg`}
      alt=""
      width={24}
      height={24}
      unoptimized
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}
