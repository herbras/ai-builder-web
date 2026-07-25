import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function RiverCrossing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [key, setKey] = useState(0);

  return (
    <div ref={ref} className="my-8 rounded-2xl bg-white/80 dark:bg-neutral-900/70 p-6 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800">
      <svg key={key} viewBox="0 0 600 200" className="w-full h-auto" role="img" aria-label="River Crossing Model">
        {/* River */}
        <motion.rect
          x="200" y="60" width="200" height="80" rx="8"
          fill="#171717" opacity={0.05}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.05 } : {}}
          transition={{ duration: 0.5 }}
        />
        <motion.text
          x="300" y="105" textAnchor="middle" fontSize="11" fill="#737373" opacity={0.4}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.4 } : {}}
          transition={{ delay: 0.3 }}
        >
          JEMBATAN (Solution)
        </motion.text>

        {/* Left box - Sisi Sini */}
        <motion.rect
          x="20" y="60" width="140" height="80" rx="12"
          fill="none" stroke="#171717" strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        />
        <motion.text
          x="90" y="95" textAnchor="middle" fontSize="13" fontWeight="700" fill="#171717"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          Sisi Sini
        </motion.text>
        <motion.text
          x="90" y="115" textAnchor="middle" fontSize="10" fill="#737373" opacity={0.6}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.6 } : {}}
          transition={{ delay: 0.6 }}
        >
          Current Pain
        </motion.text>

        {/* Right box - Sisi Sana */}
        <motion.rect
          x="440" y="60" width="140" height="80" rx="12"
          fill="none" stroke="#525252" strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <motion.text
          x="510" y="95" textAnchor="middle" fontSize="13" fontWeight="700" fill="#525252"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          Sisi Sana
        </motion.text>
        <motion.text
          x="510" y="115" textAnchor="middle" fontSize="10" fill="#737373" opacity={0.6}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.6 } : {}}
          transition={{ delay: 0.9 }}
        >
          Desired Outcome
        </motion.text>

        {/* Bridge path */}
        <motion.path
          d="M160 100 L200 100 Q300 70 400 100 L440 100"
          fill="none" stroke="#171717" strokeWidth="3" strokeDasharray="6 4"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.5 }}
        />

        {/* Moving dot */}
        <motion.circle
          r="8" fill="#171717"
          initial={{ cx: 90, cy: 100, opacity: 0 }}
          animate={isInView ? {
            cx: [90, 200, 300, 400, 510],
            cy: [100, 100, 80, 100, 100],
            opacity: [0, 1, 1, 1, 1],
          } : {}}
          transition={{ duration: 2.5, delay: 1.2, ease: "easeInOut" }}
        />
      </svg>

      <div className="mt-3 flex justify-center">
        <button
          onClick={() => setKey(k => k + 1)}
          className="text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 font-medium transition-colors"
        >
          &#8635; Replay
        </button>
      </div>
    </div>
  );
}
