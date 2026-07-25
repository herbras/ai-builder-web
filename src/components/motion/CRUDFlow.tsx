import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function CRUDFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [key, setKey] = useState(0);

  const ops = [
    { x: 250, y: 30, label: 'Create', icon: '+', color: '#404040' },
    { x: 430, y: 110, label: 'Read', icon: '\u25C9', color: '#525252' },
    { x: 250, y: 190, label: 'Update', icon: '\u270E', color: '#737373' },
    { x: 70, y: 110, label: 'Delete', icon: '\u2715', color: '#171717' },
  ];

  return (
    <div ref={ref} className="my-8 rounded-2xl bg-white/80 dark:bg-neutral-900/70 p-6 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800">
      <svg key={key} viewBox="0 0 500 240" className="w-full h-auto" role="img" aria-label="CRUD Flow">
        {/* Circular path */}
        <motion.ellipse
          cx="250" cy="115" rx="170" ry="80"
          fill="none" stroke="#d4d4d4" strokeWidth="1.5" strokeDasharray="5 5" opacity={0.4}
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.5 }}
        />

        {/* Nodes */}
        {ops.map((op, i) => (
          <g key={i}>
            <motion.circle
              cx={op.x} cy={op.y + 5} r="28"
              fill="white" stroke={op.color} strokeWidth="2.5"
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.3, type: 'spring', stiffness: 200 }}
            />
            <motion.text
              x={op.x} y={op.y + 2} textAnchor="middle" fontSize="16" fill={op.color}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 + i * 0.3 }}
            >
              {op.icon}
            </motion.text>
            <motion.text
              x={op.x} y={op.y + 18} textAnchor="middle" fontSize="11" fontWeight="700" fill={op.color}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 + i * 0.3 }}
            >
              {op.label}
            </motion.text>
          </g>
        ))}

        {/* Animated dot cycling */}
        <motion.circle
          r="6" fill="#171717"
          initial={{ opacity: 0 }}
          animate={isInView ? {
            cx: [250, 430, 250, 70, 250],
            cy: [35, 115, 195, 115, 35],
            opacity: [0, 1, 1, 1, 0.5],
          } : {}}
          transition={{ delay: 2, duration: 3, ease: "easeInOut" }}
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
