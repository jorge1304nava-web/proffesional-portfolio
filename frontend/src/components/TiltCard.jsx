import { useRef, useState } from "react";

export default function TiltCard({
  title,
  description,
  image,
}) {
  const cardRef = useRef(null);

  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  const [glow, setGlow] = useState({
    x: 50,
    y: 50,
  });

  const handleMouseMove = (event) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    // Mouse position relative to the card
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Calculate percentage
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setRotation({
      x: rotateX,
      y: rotateY,
    });

    setGlow({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setGlow({ x: 50, y: 50 });
  };

  return (
    <div className="perspective-[1000px]">

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `
            rotateX(${rotation.x}deg)
            rotateY(${rotation.y}deg)
          `,
        }}
        className="
          relative overflow-hidden
          rounded-2xl border border-zinc-800
          bg-zinc-900
          transition-transform duration-150
          hover:border-green-400
        "
      >

        {/* MOUSE GLOW */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: `radial-gradient(
              circle at ${glow.x}% ${glow.y}%,
              rgba(74,222,128,0.15),
              transparent 55%
            )`,
          }}
        />

        {/* IMAGE */}
        <img
          src={image}
          alt={title}
          className="h-64 w-full object-cover"
        />

        {/* INFORMATION */}
        <div className="relative z-20 p-6">

          <h3 className="text-2xl font-bold text-white">
            {title}
          </h3>

          <p className="mt-3 text-gray-400">
            {description}
          </p>

        </div>

      </div>
    </div>
  );
}