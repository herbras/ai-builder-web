import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function FrontendBackend() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [key, setKey] = useState(0);

  const layers = [
    { y: 20, label: 'Frontend', sub: 'Browser \u00B7 UI \u00B7 UX', color: '#525252' },
    { y: 90, label: 'Backend', sub: 'Cloudflare Workers \u00B7 API', color: '#171717' },
    { y: 160, label: 'Database', sub: 'Supabase \u00B7 D1 \u00B7 KV', color: '#737373' },
  ];

  return (
    <div ref={ref} className="my-8 rounded-2xl bg-white/80 dark:bg-neutral-900/70 p-6 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800">
      <svg key={key} viewBox="0 0 500 230" className="w-full h-auto" role="img" aria-label="Frontend Backend Database">
        {layers.map((layer, i) => (
          <g key={i}>
            <motion.rect
              x="100" y={layer.y} width="300" height="50" rx="10"
              fill="none" stroke={layer.color} strokeWidth="2"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.3, duration: 0.5 }}
            />
            <motion.text
              x="250" y={layer.y + 25} textAnchor="middle" fontSize="14" fontWeight="700" fill={layer.color}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: i * 0.3 + 0.2 }}
            >
              {layer.label}
            </motion.text>
            <motion.text
              x="250" y={layer.y + 42} textAnchor="middle" fontSize="9" fill={layer.color} opacity={0.5}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 0.5 } : {}}
              transition={{ delay: i * 0.3 + 0.3 }}
            >
              {layer.sub}
            </motion.text>
          </g>
        ))}

        {/* Arrow down: Frontend -> Backend */}
        <motion.line
          x1="250" y1="70" x2="250" y2="90"
          stroke="#171717" strokeWidth="2" markerEnd="url(#arrowDown)"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        />

        {/* Arrow down: Backend -> Database */}
        <motion.line
          x1="250" y1="140" x2="250" y2="160"
          stroke="#737373" strokeWidth="2" markerEnd="url(#arrowDown)"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.3 }}
        />

        {/* Data flow dot going down */}
        <motion.circle
          r="5" fill="#171717"
          initial={{ cx: 230, cy: 70, opacity: 0 }}
          animate={isInView ? {
            cy: [70, 90, 140, 160],
            opacity: [0, 1, 1, 0],
          } : {}}
          transition={{ delay: 1.5, duration: 1.5, ease: "easeInOut" }}
        />

        {/* Data flow dot going up */}
        <motion.circle
          r="5" fill="#525252"
          initial={{ cx: 270, cy: 160, opacity: 0 }}
          animate={isInView ? {
            cy: [160, 140, 90, 70, 45],
            opacity: [0, 1, 1, 1, 0],
          } : {}}
          transition={{ delay: 2.5, duration: 1.5, ease: "easeInOut" }}
        />

        {/* Labels */}
        <motion.text
          x="215" y="82" fontSize="8" fill="#737373"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.7 } : {}}
          transition={{ delay: 1.5 }}
        >
          request &#8595;
        </motion.text>
        <motion.text
          x="262" y="155" fontSize="8" fill="#525252"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.7 } : {}}
          transition={{ delay: 2.5 }}
        >
          &#8593; response
        </motion.text>

        <defs>
          <marker id="arrowDown" markerWidth="8" markerHeight="6" refX="4" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6 Z" fill="#171717" />
          </marker>
        </defs>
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
