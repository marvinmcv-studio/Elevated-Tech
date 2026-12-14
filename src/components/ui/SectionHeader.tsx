import { cn } from "@/lib/ui";
import { SplitText } from "./SplitText";

/**
 * Kicker labels above headings were retired in the 2026-12 redesign: the heading carries the weight.
 * Kept as a no-op so existing call sites and copy keys still compile.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Eyebrow(_props: { children: React.ReactNode; dark?: boolean }) {
  return null;
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  dark = false,
  align = "left",
  className,
  as = "h2",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <SplitText
        as={as}
        text={title}
        className={cn(
          "text-balance text-[clamp(2.1rem,4.8vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.04em]",
          dark ? "text-white" : "text-ink",
        )}
      />
      {body && (
        <p
          data-reveal
          className={cn("mt-5 max-w-2xl text-pretty text-lg leading-relaxed", dark ? "text-white/70" : "text-ink-soft", align === "center" && "mx-auto")}
        >
          {body}
        </p>
      )}
    </div>
  );
}
