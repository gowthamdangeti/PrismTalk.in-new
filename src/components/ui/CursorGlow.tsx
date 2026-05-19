import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === "pointer" ||
        target.closest("button") !== null ||
        target.closest("a") !== null ||
        target.closest("[role='button']") !== null
      );
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-30 mix-blend-screen"
        animate={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(110, 86, 207, 0.06), transparent 40%)`,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.1 }}
      />
      <motion.div
        className="pointer-events-none fixed z-30 rounded-full"
        animate={{
          x: position.x - (isPointer ? 20 : 10),
          y: position.y - (isPointer ? 20 : 10),
          width: isPointer ? 40 : 20,
          height: isPointer ? 40 : 20,
          opacity: isPointer ? 0.3 : 0.15,
          background: "var(--primary)",
          filter: "blur(8px)",
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.08 }}
      />
    </>
  );
}
