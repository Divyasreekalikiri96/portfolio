"use client";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Architectural subtle grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />

      {/* Top-left cyan glow */}
      <div
        className="absolute -top-48 -left-48 h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, rgba(34, 211, 238, 0) 70%)",
        }}
      />

      {/* Mid-right indigo glow */}
      <div
        className="absolute top-1/3 -right-48 h-[560px] w-[560px] rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(129, 140, 248, 0.12) 0%, rgba(129, 140, 248, 0) 70%)",
        }}
      />

      {/* Bottom emerald subtle glow */}
      <div
        className="absolute -bottom-48 left-1/3 h-[460px] w-[460px] rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(52, 211, 153, 0.08) 0%, rgba(52, 211, 153, 0) 70%)",
        }}
      />
    </div>
  );
}
