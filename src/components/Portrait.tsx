import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface PortraitProps {
  src: string;
  alt: string;
}

/**
 * 4K Studio Rim-Lit Editorial Portrait.
 * Retains the real tack-sharp photograph with subtle 2x retina clarity,
 * silhouette-accurate red gel studio rim lighting that responds to cursor
 * movement, minimalist architectural halo rings, and a clean bottom melt.
 */
export function Portrait({ src, alt }: PortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.42);

  const smoothX = useSpring(pointerX, { stiffness: 130, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 130, damping: 22 });

  // Subtle physical studio-card 3D tilt (stays tack-sharp & refined)
  const rotateY = useTransform(smoothX, [0, 1], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [0, 1], [3, -3]);
  const shiftX = useTransform(smoothX, [0, 1], [-10, 10]);
  const shiftY = useTransform(smoothY, [0, 1], [-6, 6]);
  const ringShiftX = useTransform(smoothX, [0, 1], [10, -10]);
  const ringShiftY = useTransform(smoothY, [0, 1], [7, -7]);

  const spotX = useTransform(smoothX, [0, 1], ['22%', '78%']);
  const spotY = useTransform(smoothY, [0, 1], ['16%', '62%']);

  const auraBg = useMotionTemplate`radial-gradient(circle 340px at ${spotX} ${spotY}, rgba(224,34,45,0.38) 0%, rgba(180,22,30,0.14) 45%, rgba(6,5,5,0) 74%)`;
  const rimMask = useMotionTemplate`radial-gradient(circle 300px at ${spotX} ${spotY}, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.22) 100%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    pointerX.set(
      Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(rect.width, 1)))
    );
    pointerY.set(
      Math.min(1, Math.max(0, (e.clientY - rect.top) / Math.max(rect.height, 1)))
    );
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.42);
  };

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: '1100px' }}
      className="relative flex h-full w-full items-end justify-center select-none"
    >
      {/* Interactive Crimson Studio Backlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-12%] z-0 rounded-full blur-2xl"
        style={{
          background: shouldReduceMotion
            ? 'radial-gradient(circle at 52% 40%, rgba(224,34,45,0.34) 0%, rgba(160,18,26,0.12) 48%, rgba(6,5,5,0) 74%)'
            : auraBg,
        }}
      />

      {/* Minimalist Architectural Halo Rings (counter-parallax depth layer) */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: ringShiftX, y: ringShiftY }}
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
      >
        <svg
          viewBox="0 0 560 560"
          className="w-[92%] max-w-[490px] h-auto overflow-visible -translate-y-4 sm:-translate-y-6"
          fill="none"
        >
          {/* Outer fine crimson segmented arc */}
          <circle
            cx="280"
            cy="280"
            r="252"
            stroke="rgba(224,34,45,0.32)"
            strokeWidth="1"
            strokeDasharray="160 44 64 44"
            className="origin-center animate-slow-spin"
          />
          {/* Inner crisp cream hairline ring */}
          <circle
            cx="280"
            cy="280"
            r="214"
            stroke="rgba(242,236,225,0.12)"
            strokeWidth="1"
          />
          {/* Subtle precision crosshair ticks */}
          <line x1="280" y1="14" x2="280" y2="32" stroke="rgba(224,34,45,0.75)" strokeWidth="1.5" />
          <line x1="280" y1="528" x2="280" y2="546" stroke="rgba(242,236,225,0.28)" strokeWidth="1" />
          <line x1="14" y1="280" x2="32" y2="280" stroke="rgba(242,236,225,0.28)" strokeWidth="1" />
          <line x1="528" y1="280" x2="546" y2="280" stroke="rgba(224,34,45,0.75)" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Tack-Sharp 2x Retina Real Portrait + Dynamic Red Gel Rim-Light Overlay */}
      <motion.div
        initial={
          shouldReduceMotion
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 24, scale: 0.97 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={
          shouldReduceMotion
            ? undefined
            : {
                x: shiftX,
                y: shiftY,
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative z-10 flex h-full w-full items-end justify-center"
      >
        {/* Clean bottom-only dissolve so face, hair & upper suit stay 100% tack-sharp */}
        <div
          className="relative flex h-[96%] w-auto items-end justify-center"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0.6) 88%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0.6) 88%, rgba(0,0,0,0) 100%)',
          }}
        >
          {/* Base crisp photographic portrait */}
          <img
            src={src}
            alt={alt}
            width={1040}
            height={1040}
            loading="eager"
            decoding="async"
            draggable={false}
            className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_54px_rgba(0,0,0,0.85)]"
          />

          {/* Silhouette-accurate red gel studio rim-light layer */}
          <motion.img
            src="/images/me-rim.webp"
            alt=""
            aria-hidden="true"
            width={1040}
            height={1040}
            loading="eager"
            decoding="async"
            draggable={false}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    WebkitMaskImage: rimMask,
                    maskImage: rimMask,
                  }
            }
            className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom mix-blend-screen opacity-90"
          />
        </div>

        {/* Crisp bottom ink floor melt tying shoulders seamlessly into hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[24%]"
          style={{
            background:
              'linear-gradient(to top, #060505 0%, rgba(6,5,5,0.68) 42%, rgba(6,5,5,0) 100%)',
          }}
        />
      </motion.div>
    </div>
  );
}
