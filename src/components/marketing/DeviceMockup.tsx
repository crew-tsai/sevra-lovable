import { cn } from "@/lib/utils";

interface DeviceMockupProps {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  url?: string;
  className?: string;
}

const DEVICE_MATERIALS = {
  frame: "var(--device-frame-gradient)",
  button: "var(--device-button-gradient)",
  lens: "var(--device-lens-gradient)",
  glass: "var(--device-glass-gradient)",
} as const;

function StatusBarIcons() {
  return (
    <svg viewBox="0 0 48 12" fill="none" aria-hidden="true" className="w-auto" style={{ height: "4cqw" }}>
      {/* cellular */}
      <rect x="0" y="7.5" width="3" height="4.5" rx="1" fill="currentColor" />
      <rect x="4.6" y="5.2" width="3" height="6.8" rx="1" fill="currentColor" />
      <rect x="9.2" y="3" width="3" height="9" rx="1" fill="currentColor" />
      <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor" />
      {/* wifi */}
      <path d="M22.4 4.4a7.6 7.6 0 0 1 9.8 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M24.6 7.1a4.4 4.4 0 0 1 5.4 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="27.3" cy="9.9" r="1.3" fill="currentColor" />
      {/* battery */}
      <rect x="35" y="2.4" width="10" height="7.2" rx="2.2" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
      <rect x="36.6" y="4" width="6.8" height="4" rx="1.2" fill="currentColor" />
      <path d="M46.2 5.1v1.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

function IPhone17({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={cn("relative isolate", className)}
      style={{ containerType: "inline-size" }}
      data-device="iphone-17"
    >
      {/* Machined side buttons sit just behind the front enclosure. */}
      <span
        className="absolute -left-[0.45%] top-[15.5%] h-[4%] w-[1%] rounded-l-full"
        style={{ background: DEVICE_MATERIALS.button, boxShadow: "var(--device-button-shadow)" }}
      />
      <span
        className="absolute -left-[0.45%] top-[23%] h-[7%] w-[1%] rounded-l-full"
        style={{ background: DEVICE_MATERIALS.button, boxShadow: "var(--device-button-shadow)" }}
      />
      <span
        className="absolute -left-[0.45%] top-[32%] h-[7%] w-[1%] rounded-l-full"
        style={{ background: DEVICE_MATERIALS.button, boxShadow: "var(--device-button-shadow)" }}
      />
      <span
        className="absolute -right-[0.45%] top-[24.5%] h-[10.5%] w-[1%] rounded-r-full"
        style={{ background: DEVICE_MATERIALS.button, boxShadow: "var(--device-button-shadow)" }}
      />

      {/* A thin rear lip gives the enclosure depth without a heavy chrome ring. */}
      <span
        className="absolute inset-y-[0.35%] inset-x-[0.7%] -z-10 translate-x-[0.7%] rounded-[14%]"
        style={{ background: "hsl(var(--device-edge-shadow))" }}
      />

      <div
        className="relative rounded-[14%] p-[1.3%]"
        style={{ background: DEVICE_MATERIALS.frame, boxShadow: "var(--device-frame-shadow)" }}
      >
        <span
          className="pointer-events-none absolute inset-[0.4%] z-40 rounded-[13.6%]"
          style={{ boxShadow: "var(--device-rim-shadow)" }}
          aria-hidden="true"
        />

        {/* Narrow black bezel, closer to a real edge-to-edge display. */}
        <div
          className="relative overflow-hidden rounded-[12.6%] p-[0.7%]"
          style={{ background: "hsl(var(--device-bezel))" }}
        >
          <div
            className="relative aspect-[402/874] w-full overflow-hidden rounded-[11.6%]"
            style={{ background: "hsl(var(--device-screen))", boxShadow: "var(--device-screen-shadow)" }}
          >
            <div
              className="absolute inset-x-0 top-0 z-20 flex h-[6.5%] items-center justify-between px-[7%]"
              style={{ color: "hsl(var(--device-screen-foreground))" }}
            >
              <span className="font-semibold leading-none tracking-tight" style={{ fontSize: "3.6cqw" }}>
                9:41
              </span>
              <StatusBarIcons />
            </div>

            <div
              className="absolute left-1/2 top-[1.15%] z-30 h-[3.8%] w-[29%] -translate-x-1/2 rounded-full"
              style={{ background: "hsl(var(--device-bezel))", boxShadow: "var(--device-island-shadow)" }}
            >
              <span
                className="absolute right-[13%] top-1/2 aspect-square h-[48%] -translate-y-1/2 rounded-full"
                style={{ background: DEVICE_MATERIALS.lens }}
              />
              <span
                className="absolute right-[17%] top-[31%] h-[8%] w-[3%] rounded-full"
                style={{ background: "hsl(var(--device-glass) / 0.32)" }}
              />
            </div>

            <img
              src={src}
              alt={alt}
              className="absolute inset-x-0 bottom-0 h-[93.5%] w-full object-cover object-top"
              loading="lazy"
            />

            {/* Very restrained glass reflections keep the interface readable. */}
            <span
              className="pointer-events-none absolute inset-0 z-30 rounded-[11.6%]"
              style={{ background: DEVICE_MATERIALS.glass }}
              aria-hidden="true"
            />
            <span
              className="absolute bottom-[0.8%] left-1/2 z-40 h-[0.55%] w-[32%] -translate-x-1/2 rounded-full"
              style={{ background: "hsl(var(--device-screen-foreground) / 0.78)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeviceMockup({ desktopSrc, mobileSrc, alt, url = "app.sevra.ai", className }: DeviceMockupProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Desktop browser */}
      <div
        className="rounded-xl overflow-hidden border border-border bg-card"
        style={{ boxShadow: "0 30px 80px -20px hsl(258 100% 65% / 0.3), 0 20px 40px -20px hsl(11 100% 62% / 0.25)" }}
      >
        <div className="flex items-center gap-2 px-4 py-3 bg-secondary/60 border-b border-border">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="px-3 py-1 rounded-md bg-background/60 text-xs text-muted-foreground font-mono">
              {url}
            </div>
          </div>
        </div>
        <img src={desktopSrc} alt={alt} className="w-full h-auto block" loading="lazy" />
      </div>

      {/* Mobile phone, overlapping bottom-right */}
      <div className="hidden sm:block absolute -bottom-8 -right-4 md:-right-8 w-[22%] max-w-[220px] min-w-[140px]">
        <IPhone17 src={mobileSrc} alt={`${alt} on mobile`} />
      </div>

      {/* Mobile shown stacked on small screens */}
      <div className="sm:hidden mt-6 mx-auto w-[60%] max-w-[240px]">
        <IPhone17 src={mobileSrc} alt={`${alt} on mobile`} />
      </div>
    </div>
  );
}
