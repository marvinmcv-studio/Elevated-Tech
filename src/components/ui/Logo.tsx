import { cn } from "@/lib/ui";

/**
 * Elevated Tech logo, direction A ("Peak") from the Claude Design canvas:
 * the v of "elevated" flips into an upward chevron, and the icon stacks two chevrons (rank up).
 * Same green as El Camba so the robot renders still match.
 */
export function LogoMark({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-8 shrink-0", className)}>
      <rect width="64" height="64" rx="15" fill={dark ? "#19e36b" : "#0a0f0c"} />
      <path d="M14 40 L32 21 L50 40" fill="none" stroke={dark ? "#0a0f0c" : "#19e36b"} strokeWidth="7" />
      <path d="M14 52 L32 33 L50 52" fill="none" stroke={dark ? "#0a0f0c" : "#ffffff"} strokeWidth="7" opacity="0.35" />
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 whitespace-nowrap", className)}>
      <LogoMark dark={dark} />
      <span
        className={cn(
          "font-display flex items-baseline text-[21px] font-extrabold leading-none tracking-[-0.045em]",
          dark ? "text-white" : "text-ink",
        )}
      >
        <span className="sr-only">Elevated Tech</span>
        <span aria-hidden="true" className="flex items-baseline">
          ele
          <svg viewBox="0 0 40 34" className="mx-[0.02em] h-[0.62em] w-auto translate-y-[0.02em]">
            <path d="M3 32 L20 5 L37 32" fill="none" stroke={dark ? "#19e36b" : "#0f9d4c"} strokeWidth="7.5" />
          </svg>
          ated
          <span className={cn("ml-[0.22em] font-medium", dark ? "text-white/60" : "text-ink/60")}>tech</span>
        </span>
      </span>
    </span>
  );
}
