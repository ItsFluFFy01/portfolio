import { useState } from "react";
import { motion } from "framer-motion";

const PALETTE = [
  "linear-gradient(135deg, var(--accent), var(--accent-end))",
  "linear-gradient(135deg, var(--accent-2), #38bdf8)",
  "linear-gradient(135deg, #10b981, #059669)",
  "linear-gradient(135deg, #f59e0b, #ea580c)",
];

interface TechChipProps {
  label: string;
  index?: number;
}

export default function TechChip({ label, index = 0 }: TechChipProps) {
  const [clicks, setClicks] = useState(0);
  const active = clicks > 0;
  const bg = active ? PALETTE[(index + clicks - 1) % PALETTE.length] : undefined;

  return (
    <motion.button
      type="button"
      className="tech-chip"
      data-active={active}
      style={bg ? { background: bg } : undefined}
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      animate={active ? { scale: [1, 1.08, 1] } : undefined}
      transition={{ type: "spring", stiffness: 450, damping: 22 }}
      onClick={() => setClicks((c) => (c >= PALETTE.length ? 0 : c + 1))}
      title={label}
    >
      {active && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#fff",
            display: "inline-block",
          }}
        />
      )}
      <span>{label}</span>
    </motion.button>
  );
}
