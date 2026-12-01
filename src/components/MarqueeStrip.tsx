export function MarqueeStrip() {
  const items = Array.from({ length: 8 });

  return (
    <div
      className="relative w-full overflow-hidden bg-[#4A99EC] py-3.5 text-white select-none"
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide sm:text-sm">
        {items.map((_, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap shrink-0">
            <span className="font-semibold">Véritas Odontologia Estética</span>
            <span className="h-1 w-1 rounded-full bg-white/70" />
            <span className="text-white/90">Lentes de Porcelana</span>
            <span className="h-1 w-1 rounded-full bg-white/70" />
            <span className="text-white/90">Implantes Guiados 3D</span>
            <span className="h-1 w-1 rounded-full bg-white/70" />
            <span className="text-white/90">Harmonização Facial</span>
            <span className="h-1 w-1 rounded-full bg-white/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
