import { cn } from "@/lib/utils";

interface DeviceMockupProps {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  url?: string;
  className?: string;
}

const TITANIUM =
  "linear-gradient(150deg, #f8fafc 0%, #c8ced5 16%, #8d949c 42%, #e2e7ec 58%, #7c838b 82%, #eef2f6 100%)";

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
    <div className={cn("relative", className)} style={{ containerType: "inline-size" }}>
      {/* side buttons: action + volume on the left, power on the right */}
      <span
        className="absolute -left-[0.55%] top-[15.5%] h-[4.2%] w-[1.1%] rounded-l-[3px]"
        style={{ background: TITANIUM }}
      />
      <span
        className="absolute -left-[0.55%] top-[23.5%] h-[7.5%] w-[1.1%] rounded-l-[3px]"
        style={{ background: TITANIUM }}
      />
      <span
        className="absolute -left-[0.55%] top-[33%] h-[7.5%] w-[1.1%] rounded-l-[3px]"
        style={{ background: TITANIUM }}
      />
      <span
        className="absolute -right-[0.55%] top-[25%] h-[11%] w-[1.1%] rounded-r-[3px]"
        style={{ background: TITANIUM }}
      />

      {/* titanium frame */}
      <div
        className="relative rounded-[12%] p-[2%]"
        style={{
          background: TITANIUM,
          boxShadow:
            "0 28px 55px -14px hsl(0 0% 0% / 0.65), inset 0 0 0 1px hsl(0 0% 100% / 0.45), inset 0 0 12px hsl(0 0% 0% / 0.25)",
        }}
      >
        {/* black bezel */}
        <div className="relative overflow-hidden rounded-[9.5%] bg-black p-[1%]">
          {/* screen */}
          <div className="relative aspect-[390/887] w-full overflow-hidden rounded-[8%] bg-white">
            {/* status bar */}
            <div className="absolute inset-x-0 top-0 z-20 flex h-[5%] items-center justify-between px-[7.5%] text-black">
              <span className="font-semibold leading-none tracking-tight" style={{ fontSize: "3.8cqw" }}>
                9:41
              </span>
              <StatusBarIcons />
            </div>

            {/* dynamic island */}
            <div className="absolute left-1/2 top-[1.3%] z-30 h-[4.05%] w-[31.8%] -translate-x-1/2 rounded-full bg-black">
              <span className="absolute right-[15%] top-1/2 h-[36%] w-[8%] -translate-y-1/2 rounded-full bg-[#13222f]" />
            </div>

            {/* app screen */}
            <img
              src={src}
              alt={alt}
              className="absolute inset-x-0 bottom-0 h-[95%] w-full object-cover"
              loading="lazy"
            />

            {/* home indicator */}
            <span className="absolute bottom-[0.9%] left-1/2 z-30 h-[0.75%] w-[34%] -translate-x-1/2 rounded-full bg-black/75" />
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
