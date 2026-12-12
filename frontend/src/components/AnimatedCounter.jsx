import { useEffect, useRef, useState } from "react";

export default function AnimatedCounter({
  target,
  label,
  suffix = "+",
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const counterRef = useRef(null);

  // Detect when the component enters the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const element = counterRef.current;

    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  // Animate the number
  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const startTime = performance.now();
    let animationFrame;

    function animate(currentTime) {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    }

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, target]);

  return (
    <div ref={counterRef} className="text-center">

      <h3 className="text-5xl font-bold text-green-400">
        {count}{suffix}
      </h3>

      <p className="mt-3 text-lg text-gray-400">
        {label}
      </p>

    </div>
  );
}