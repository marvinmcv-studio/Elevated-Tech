import type { ReactNode } from "react";
import shots from "@/content/shots.json";
import { hostOf, type Project } from "@/content/kb";

const SHOTS = new Set<string>(shots);
export const hasShot = (slug: string) => SHOTS.has(slug);

/** Small mono label with a pulsing dot, above every section heading. */
export function Kicker({ children, color, live = true, className = "" }: { children: ReactNode; color?: string; live?: boolean; className?: string }) {
  return (
    <p className={`kicker ${className}`}>
      <span className={`dot ${live ? "dot-live" : ""}`} style={color ? ({ "--dot": color } as React.CSSProperties) : undefined} aria-hidden="true" />
      {children}
    </p>
  );
}

/** Plain statement + italic serif accent clause. */
export function Title({
  as: Tag = "h2",
  text,
  em,
  after,
  className = "h2",
  id,
}: {
  as?: "h1" | "h2" | "h3";
  text: string;
  em?: string;
  after?: string;
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} className={`display ${className}`}>
      {text}
      {em ? (
        <>
          {" "}
          <em>{em}</em>
        </>
      ) : null}
      {after ? ` ${after}` : null}
    </Tag>
  );
}

export const Arrow = ({ className = "" }: { className?: string }) => (
  <span aria-hidden="true" className={className}>
    →
  </span>
);

export function WhatsAppIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4s.3-1.3.2-1.4-.3-.2-.5-.3zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

/**
 * Screenshot of a live project inside a browser frame. Projects without a captured screenshot
 * yet show a typographic cover (never a fake screenshot).
 */
export function Shot({
  slug,
  project,
  size = "sm",
  eager = false,
  className = "",
}: {
  slug: string;
  project: Project;
  size?: "sm" | "xs";
  eager?: boolean;
  className?: string;
}) {
  return (
    <div className={`frame ${className}`}>
      <div className="frame-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="frame-url">{hostOf(project.url)}</span>
      </div>
      {hasShot(slug) ? (
        <img
          src={`/assets/work/${slug}-${size}.webp`}
          srcSet={`/assets/work/${slug}-xs.webp 480w, /assets/work/${slug}-sm.webp 1200w`}
          sizes={size === "xs" ? "(min-width: 768px) 30vw, 90vw" : "(min-width: 1024px) 50vw, 95vw"}
          width={size === "xs" ? 480 : 1200}
          height={size === "xs" ? 300 : 750}
          alt={`${project.name} website`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="block aspect-[16/10] w-full object-cover object-top"
        />
      ) : (
        <div
          role="img"
          aria-label={`${project.name} website`}
          className="relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden bg-[radial-gradient(120%_90%_at_100%_0%,#3a1512_0%,#161414_55%)] p-[6%]"
        >
          <span className="mono text-[clamp(9px,1vw,11px)] text-muted">{project.sector}</span>
          <span className="display mt-2 text-[clamp(1.3rem,3.4vw,2.8rem)] leading-none">{project.name}</span>
          <span className="mono mt-3 text-[clamp(9px,1vw,11px)] text-orange">Live at {hostOf(project.url)}</span>
        </div>
      )}
    </div>
  );
}
