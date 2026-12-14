import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { screenshotsOf, type Project } from "@/content/portfolio";
import longshots from "@/content/longshots.json";
import { cn } from "@/lib/ui";
import { ProjectCover, hostOf } from "./ProjectCover";
import { LiveZone } from "./LiveZone";

const long = longshots as unknown as Record<string, [number, number]>;

/**
 * Project thumbnail, in the client's own colours:
 *  - a browser window that slowly scrolls through the real site (top 4 screens, `<key>-long.webp`,
 *    made by scripts/longshots.cjs) while the card is on screen, or slowly pans the first screen
 *    when there is no long shot yet;
 *  - the phone version floating in front, when there is one;
 *  - phone-first projects get a centred phone instead.
 * Falls back to the illustrated cover until a screenshot exists. Still under reduced motion.
 */
export function ProjectThumb({
  project,
  locale,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  size = "md",
  chrome = true,
}: {
  project: Project;
  locale: Locale;
  sizes?: string;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
  /** Show the browser bar above desktop screenshots. */
  chrome?: boolean;
}) {
  const shot = screenshotsOf(project.key);
  const c = project.cover;
  const phoneFirst = c.device === "phone";
  const longShot = long[project.key];
  const desktop = longShot ? `/projects/${project.key}-long.webp` : shot.desktop;
  const vars = { "--c-bg": c.bg, "--c-ac": c.accent } as React.CSSProperties;
  const backdrop =
    "bg-[radial-gradient(90%_80%_at_85%_110%,color-mix(in_oklab,var(--c-ac)_70%,transparent),transparent_65%),radial-gradient(70%_60%_at_0%_0%,color-mix(in_oklab,var(--c-ac)_35%,transparent),transparent_70%),linear-gradient(150deg,color-mix(in_oklab,var(--c-bg)_80%,#fff_8%),var(--c-bg))]";

  if (phoneFirst && shot.mobile)
    return (
      <LiveZone style={vars} className={cn("thumb relative size-full overflow-hidden", backdrop)}>
        <div className="thumb-float absolute left-1/2 top-[9%] aspect-[390/844] h-[122%] -translate-x-1/2 rounded-[2rem] bg-[#0d0d0d] p-[5px] shadow-[0_40px_70px_-25px_rgb(0_0_0/0.7)]">
          <div className="relative size-full overflow-hidden rounded-[1.7rem] bg-white">
            <Image src={shot.mobile} alt="" fill sizes="260px" priority={priority} className="object-cover object-top" />
          </div>
        </div>
      </LiveZone>
    );

  if (!desktop) return <ProjectCover project={project} locale={locale} size={size} />;

  return (
    <LiveZone style={vars} className={cn("thumb relative size-full overflow-hidden", backdrop)}>
      {/* Browser window */}
      <div
        className={cn(
          "absolute overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-black/10",
          chrome ? "left-[7%] right-[7%] top-[9%] -bottom-[6%]" : "inset-0 rounded-none ring-0",
          shot.mobile && chrome && "right-[16%]",
        )}
      >
        {chrome && (
          <div className="flex h-6 items-center gap-1 border-b border-black/5 bg-[#f4f6f5] px-2.5">
            <span className="size-[7px] rounded-full bg-[#ff5f57]" />
            <span className="size-[7px] rounded-full bg-[#febc2e]" />
            <span className="size-[7px] rounded-full bg-[#28c840]" />
            <span className="ml-1.5 truncate rounded bg-white px-1.5 text-[9.5px] leading-[14px] text-muted ring-1 ring-black/5">{hostOf(project.url)}</span>
          </div>
        )}
        <div className={cn("thumb-view relative overflow-hidden [container-type:size]", chrome ? "h-[calc(100%-1.5rem)]" : "h-full")}>
          {longShot ? (
            <Image
              src={desktop}
              alt=""
              width={longShot[0]}
              height={longShot[1]}
              sizes={sizes}
              priority={priority}
              className="thumb-scroll block h-auto w-full max-w-none"
            />
          ) : (
            <Image src={desktop} alt="" fill sizes={sizes} priority={priority} className="thumb-pan object-cover object-top" />
          )}
        </div>
      </div>

      {/* Phone in front */}
      {shot.mobile && chrome && (
        <div className="thumb-float absolute -bottom-[14%] right-[5%] aspect-[390/844] w-[24%] rounded-[1.1rem] bg-[#0d0d0d] p-[3px] shadow-[0_25px_45px_-15px_rgb(0_0_0/0.7)]">
          <div className="relative size-full overflow-hidden rounded-[0.95rem] bg-white">
            <Image src={shot.mobile} alt="" fill sizes="140px" className="object-cover object-top" />
          </div>
        </div>
      )}
    </LiveZone>
  );
}
