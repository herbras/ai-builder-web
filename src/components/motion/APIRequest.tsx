import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function APIRequest() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [key, setKey] = useState(0);

  const nodes = [
    { x: 60, label: 'Browser', color: '#525252' },
    { x: 250, label: 'Workers', color: '#171717' },
    { x: 440, label: 'External API', color: '#737373' },
  ];

  return (
    <div ref={ref} className="my-8 rounded-2xl bg-white/80 dark:bg-neutral-900/70 p-6 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800">
      <svg key={key} viewBox="0 0 530 140" className="w-full h-auto" role="img" aria-label="API Request Response">
        {/* Nodes */}
        {nodes.map((node, i) => (
          <g key={i}>
            <motion.rect
              x={node.x - 40} y="30" width="80" height="45" rx="10"
              fill="white" stroke={node.color} strokeWidth="2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.3, duration: 0.4 }}
            />
            <motion.text
              x={node.x} y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill={node.color}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: i * 0.3 + 0.2 }}
            >
              {node.label}
            </motion.text>
          </g>
        ))}

        {/* Request arrow (top) */}
        <motion.path
          d="M100 42 L210 42"
          fill="none" stroke="#171717" strokeWidth="2" markerEnd="url(#arrowR)"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ delay: 1, duration: 0.5 }}
        />
        <motion.path
          d="M290 42 L400 42"
          fill="none" stroke="#171717" strokeWidth="2" markerEnd="url(#arrowR)"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.5 }}
        />
        <motion.text x="155" y="36" textAnchor="middle" fontSize="8" fill="#737373" initial={{ opacity: 0 }} animate={isInView ? { opacity: 0.7 } : {}} transition={{ delay: 1 }}>request &rarr;</motion.text>
        <motion.text x="345" y="36" textAnchor="middle" fontSize="8" fill="#737373" initial={{ opacity: 0 }} animate={isInView ? { opacity: 0.7 } : {}} transition={{ delay: 1.5 }}>request &rarr;</motion.text>

        {/* Response arrow (bottom) */}
        <motion.path
          d="M400 65 L290 65"
          fill="none" stroke="#525252" strokeWidth="2" markerEnd="url(#arrowL)"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ delay: 2.2, duration: 0.5 }}
        />
        <motion.path
          d="M210 65 L100 65"
          fill="none" stroke="#525252" strokeWidth="2" markerEnd="url(#arrowL)"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ delay: 2.7, duration: 0.5 }}
        />
        <motion.text x="345" y="80" textAnchor="middle" fontSize="8" fill="#737373" initial={{ opacity: 0 }} animate={isInView ? { opacity: 0.7 } : {}} transition={{ delay: 2.2 }}>&larr; response</motion.text>
        <motion.text x="155" y="80" textAnchor="middle" fontSize="8" fill="#737373" initial={{ opacity: 0 }} animate={isInView ? { opacity: 0.7 } : {}} transition={{ delay: 2.7 }}>&larr; response</motion.text>

        {/* Request dot */}
        <motion.circle
          r="5" fill="#171717"
          initial={{ cx: 100, cy: 42, opacity: 0 }}
          animate={isInView ? {
            cx: [100, 250, 440],
            opacity: [0, 1, 0],
          } : {}}
          transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
        />

        {/* Response dot */}
        <motion.circle
          r="5" fill="#525252"
          initial={{ cx: 440, cy: 65, opacity: 0 }}
          animate={isInView ? {
            cx: [440, 250, 60],
            opacity: [0, 1, 0],
          } : {}}
          transition={{ delay: 2.2, duration: 1.5, ease: "easeInOut" }}
        />

        <defs>
          <marker id="arrowR" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6 Z" fill="#171717" />
          </marker>
          <marker id="arrowL" markerWidth="8" markerHeight="6" refX="0" refY="3" orient="auto">
            <path d="M8,0 L0,3 L8,6 Z" fill="#525252" />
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
