"use client";

import { motion } from "framer-motion";

/**
 * Escena de sala ilustrada a mano en SVG (sin fotografía de stock) para el hero.
 * Cada grupo flota de forma independiente para dar sensación de profundidad.
 */
export function RoomScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 460" className={className} fill="none">
      <ellipse cx="260" cy="410" rx="220" ry="26" fill="var(--walnut-dark)" opacity="0.1" />

      {/* tapete */}
      <ellipse cx="255" cy="380" rx="210" ry="46" fill="var(--sage)" opacity="0.25" />
      <ellipse cx="255" cy="380" rx="160" ry="34" fill="var(--sage)" opacity="0.2" />

      {/* planta */}
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="52" y="300" width="46" height="52" rx="8" fill="var(--brass)" opacity="0.85" />
        <path
          d="M75 300 C 40 280 40 230 75 210 C 110 230 110 280 75 300 Z"
          fill="var(--sage-dark)"
        />
        <path
          d="M75 300 C 95 275 100 240 82 205 C 60 235 55 275 75 300 Z"
          fill="var(--sage)"
        />
      </motion.g>

      {/* lampara */}
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <rect x="432" y="150" width="6" height="120" fill="var(--walnut)" />
        <circle cx="435" cy="140" r="4" fill="var(--walnut-dark)" />
        <path d="M400 100 L470 100 L455 140 L415 140 Z" fill="var(--brass)" opacity="0.9" />
        <ellipse cx="435" cy="270" rx="28" ry="6" fill="var(--walnut-dark)" opacity="0.5" />
      </motion.g>

      {/* sillón individual */}
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
      >
        <rect x="320" y="230" width="120" height="70" rx="20" fill="var(--walnut)" />
        <rect x="308" y="256" width="22" height="66" rx="10" fill="var(--walnut-dark)" />
        <rect x="430" y="256" width="22" height="66" rx="10" fill="var(--walnut-dark)" />
        <rect x="326" y="282" width="106" height="46" rx="16" fill="var(--clay)" opacity="0.92" />
        <rect x="318" y="322" width="10" height="18" rx="3" fill="var(--walnut-dark)" />
        <rect x="432" y="322" width="10" height="18" rx="3" fill="var(--walnut-dark)" />
      </motion.g>

      {/* sofá principal */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
      >
        <rect x="40" y="220" width="270" height="90" rx="26" fill="var(--clay)" />
        <rect x="24" y="248" width="34" height="110" rx="16" fill="var(--clay-dark)" />
        <rect x="296" y="248" width="34" height="110" rx="16" fill="var(--clay-dark)" />
        <rect x="56" y="266" width="110" height="70" rx="18" fill="var(--clay-dark)" opacity="0.9" />
        <rect x="172" y="266" width="110" height="70" rx="18" fill="var(--clay-dark)" opacity="0.9" />
        <rect x="34" y="352" width="14" height="26" rx="4" fill="var(--walnut-dark)" />
        <rect x="120" y="352" width="14" height="26" rx="4" fill="var(--walnut-dark)" />
        <rect x="216" y="352" width="14" height="26" rx="4" fill="var(--walnut-dark)" />
        <rect x="300" y="352" width="14" height="26" rx="4" fill="var(--walnut-dark)" />
        {/* cojines */}
        <rect x="70" y="250" width="46" height="40" rx="10" fill="var(--sage)" transform="rotate(-4 93 270)" />
        <rect x="190" y="250" width="46" height="40" rx="10" fill="var(--brass)" opacity="0.85" transform="rotate(5 213 270)" />
      </motion.g>

      {/* mesa lateral */}
      <rect x="360" y="300" width="14" height="46" fill="var(--walnut)" />
      <rect x="440" y="300" width="14" height="46" fill="var(--walnut)" />
      <rect x="352" y="290" width="110" height="14" rx="6" fill="var(--walnut)" />
    </svg>
  );
}
