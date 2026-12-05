import Image from "next/image";
import { cn, initials } from "@/lib/utils";
import { IconUser } from "@/components/icons";

const palettes = [
  "bg-primary text-white",
  "bg-sunset-800 text-white",
  "bg-accent-600 text-white",
  "bg-sky-600 text-white",
  "bg-emerald-600 text-white",
  "bg-amber-600 text-white",
];

const sizes = {
  sm: "h-10 w-10 text-sm",
  md: "h-16 w-16 text-lg",
  lg: "h-24 w-24 text-2xl",
  xl: "h-40 w-40 text-5xl",
};

function avatarPalette(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return palettes[hash % palettes.length];
}

function placeholderInitials(source: string) {
  const clean = source.replace(/[\d©®™]/g, "").trim();
  const text = clean.replace(/\[.*?\]/g, "").trim() || clean || "?";
  return initials(text) || "?";
}

export function Avatar({
  name,
  seed,
  photo,
  size = "md",
  className,
}: {
  name: string;
  seed?: string;
  photo?: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const key = seed || name || "avatar";

  if (photo) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full ring-2 ring-surface shadow-md",
          sizes[size],
          className
        )}
      >
        <Image
          src={photo}
          alt={`Photo de ${name}`}
          fill
          sizes={size === "xl" ? "160px" : "100px"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full ring-2 ring-surface shadow-md",
        sizes[size],
        avatarPalette(key),
        className
      )}
      aria-hidden="true"
    >
      <span className="font-extrabold tracking-wide">{placeholderInitials(key)}</span>
    </div>
  );
}