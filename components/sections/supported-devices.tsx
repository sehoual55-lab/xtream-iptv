import { SectionHeading } from "@/components/section-heading";
import { BrandLogo, type BrandKey } from "@/lib/brand-logos";
import { Reveal } from "@/components/reveal";
import { getDict, type Lang } from "@/lib/i18n";

const devices: { key: BrandKey; label: string; note: string }[] = [
  { key: "samsung", label: "Samsung TV", note: "Tizen App" },
  { key: "lg", label: "LG Smart TV", note: "webOS App" },
  { key: "sony", label: "Sony TV", note: "Android TV" },
  { key: "amazon", label: "Fire TV Stick", note: "Smarters Pro" },
  { key: "appletv", label: "Apple TV", note: "Smarters Pro" },
  { key: "apple", label: "iPhone & iPad", note: "iOS App" },
  { key: "android", label: "Android", note: "TiviMate" },
  { key: "chromecast", label: "Google TV", note: "Chromecast" },
  { key: "roku", label: "Roku", note: "M3U Player" },
  { key: "xbox", label: "Xbox", note: "MyIPTV" },
  { key: "windows", label: "Windows & Mac", note: "VLC / Smarters" },
  { key: "linux", label: "Linux", note: "VLC / Kodi" },
];

export function SupportedDevices({ lang = "tr" }: { lang?: Lang }) {
  const t = getDict(lang).devices;
  return (
    <section className="section relative">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-cyan/5 blur-[120px]" />
      <div className="container relative">
        <SectionHeading
          title={
            <>
              {t.titleA} <span className="text-gold-gradient">{t.titleB}</span>
            </>
          }
          subtitle={t.subtitle}
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {devices.map((d, i) => (
            <Reveal key={d.key} delay={(i % 4) * 0.06} y={20} className="h-full">
            <div
              className="glass group h-full hover:-translate-y-1.5 relative flex flex-col items-center gap-3 overflow-hidden rounded-3xl p-6 text-center transition-all duration-300 hover:shadow-card-hover"
            >
              <span className="pointer-events-none absolute inset-x-0 -top-16 mx-auto h-32 w-32 rounded-full bg-cyan/0 blur-2xl transition-all duration-500 group-hover:bg-cyan/20" />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-charcoal-900/60 ring-1 ring-white/[0.06] transition-colors group-hover:ring-cyan/30">
                <BrandLogo brand={d.key} className="h-8 w-8 text-silver transition-colors group-hover:text-cyan" />
              </span>
              <div className="relative">
                <p className="font-semibold text-white">{d.label}</p>
                <p className="text-xs text-silver-500">{d.note}</p>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
