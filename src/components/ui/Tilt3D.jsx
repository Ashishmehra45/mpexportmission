import { useRef } from "react";

export default function Tilt3D({
  children,
  className = "",
  maxTilt = 6,
  glare = true,
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotX = (0.5 - py) * maxTilt * 2;
    const rotY = (px - 0.5) * maxTilt * 2;
    el.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;

    if (glare && glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(212, 180, 106, 0.16), transparent 62%)`;
    }
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)", willChange: "transform" }}
      className={`relative overflow-hidden ${className}`}
    >
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}