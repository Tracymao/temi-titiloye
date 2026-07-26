export function HeroBackground() {
  return (
    <>
      {/* Base */}
      <div className="absolute inset-0 bg-[#08080B]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Aurora */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#8B5CF625,transparent_65%)]" />

      {/* Glow */}
      <div className="absolute right-0 top-0 h-[700px] w-[700px] rounded-full bg-violet-600/10 blur-[180px]" />

      {/* Bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#08080B]" />
    </>
  );
}